import { useState } from "preact/hooks";

const colours = { Red: "#fa5454", Amber: "#ffb132", Green: "#27dd88" };
type Phase = keyof typeof colours;
const cycle = 36;
const channels: { name: string; phases: [number, Phase][] }[] = [
  { name: "0 Main", phases: [[12, "Green"], [15, "Amber"], [36, "Red"]] },
  { name: "1 Side", phases: [[18, "Red"], [30, "Green"], [33, "Amber"], [36, "Red"]] },
];

export default function SignalExample() {
  const [second, setSecond] = useState(13);
  return (
    <section class="mb-9 rounded-xl bg-bar p-5" aria-label="Example traffic light cycle">
      <label for="signal-second" class="mb-5 flex flex-wrap justify-between gap-2 font-medium text-heading">
        Try the two-road example
        <output for="signal-second" class="tabular-nums">{second} / {cycle} s</output>
      </label>
      <div class="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-4">
        {channels.map(({ name, phases }) => {
          const [, state] = phases.find(([end]) => second % cycle < end)!;
          return (
            <div class="contents" key={name}>
              <div class="text-sm text-heading">
                {name}
                <span class="block font-medium" style={{ color: colours[state] }}>{state}</span>
              </div>
              <div class="relative flex h-7 rounded-sm" aria-hidden="true">
                {phases.map(([end, phase], i) => (
                  <span
                    key={end}
                    style={{
                      backgroundColor: colours[phase],
                      flex: end - (phases[i - 1]?.[0] ?? 0),
                    }}
                  />
                ))}
                <span
                  class="absolute -inset-y-1 w-0.5 -translate-x-1/2 bg-white ring-2 ring-black"
                  style={{ left: `${(second / cycle) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
        <input
          class="col-start-2 w-full cursor-pointer accent-accent"
          type="range"
          id="signal-second"
          min={0}
          max={cycle}
          value={second}
          onInput={(event) => setSecond(event.currentTarget.valueAsNumber)}
        />
      </div>
      <p class="mt-4 text-sm text-muted">
        Move the slider to compare the lights. Both roads have red at 16 seconds.
        At 36 seconds the cycle starts again.
      </p>
    </section>
  );
}
