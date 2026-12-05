const BLOCK_SIZE = 512;
const encoder = new TextEncoder();

interface TarEntry {
  name: string;
  size: number;
  mode: number;
  lastModified: string;
  input: ReadableStream<Uint8Array> | Uint8Array;
}

const padding = (size: number) => (BLOCK_SIZE - size % BLOCK_SIZE) % BLOCK_SIZE;

export function tarLength(files: { size: number }[]): number {
  return files.reduce((total, { size }) => total + BLOCK_SIZE + size + padding(size), 2 * BLOCK_SIZE);
}

function tarHeader(entry: TarEntry): Uint8Array {
  const header = new Uint8Array(BLOCK_SIZE);
  const put = (value: string, offset: number) => header.set(encoder.encode(value), offset);
  const octal = (value: number, width: number, offset: number) => {
    const digits = value.toString(8);
    if (digits.length >= width) throw new Error("Server archive entry is too large for ustar");
    put(digits.padStart(width - 1, "0"), offset);
  };

  const path = encoder.encode(entry.name);
  if (path.length <= 100) {
    header.set(path);
  } else {
    const slash = entry.name.lastIndexOf("/");
    const prefix = encoder.encode(entry.name.slice(0, slash));
    const name = encoder.encode(entry.name.slice(slash + 1));
    if (slash < 0 || prefix.length > 155 || name.length > 100) {
      throw new Error("Server archive path is too long for ustar");
    }
    header.set(name);
    header.set(prefix, 345);
  }
  octal(entry.mode, 8, 100);
  octal(0, 8, 108); // uid
  octal(0, 8, 116); // gid
  octal(entry.size, 12, 124);
  octal(Math.floor(Date.parse(entry.lastModified) / 1000), 12, 136);
  header.fill(32, 148, 156);
  put("0", 156); // Regular file.
  put("ustar\0", 257);
  put("00", 263);
  octal(header.reduce((sum, byte) => sum + byte, 0), 7, 148);
  header[154] = 0;
  return header;
}

export function makeTar(entries: AsyncIterable<TarEntry>): ReadableStream<Uint8Array> {
  async function* blocks() {
    for await (const entry of entries) {
      yield tarHeader(entry);
      let remaining = entry.size;
      if (entry.input instanceof Uint8Array) {
        if (entry.input.length !== remaining) throw new Error(`Invalid size for ${entry.name}`);
        if (remaining) yield entry.input;
        remaining = 0;
      } else {
        for await (const chunk of entry.input) {
          remaining -= chunk.length;
          if (remaining < 0) throw new Error(`Invalid size for ${entry.name}`);
          yield chunk;
        }
      }
      if (remaining) throw new Error(`Incomplete file from Atlas: ${entry.name}`);
      const pad = padding(entry.size);
      if (pad) yield new Uint8Array(pad);
    }
    yield new Uint8Array(2 * BLOCK_SIZE);
  }

  const iterator = blocks();
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      const next = await iterator.next();
      if (next.done) controller.close();
      else controller.enqueue(next.value);
    },
    async cancel() {
      await iterator.return(undefined);
    },
  });
}
