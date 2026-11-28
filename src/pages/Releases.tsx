import { PageHead, Tag, Untrusted } from "../components/ui";
import { atlasReleases, type AtlasRelease } from "../lib/atlas";
import { ago, date } from "../lib/github";
import { useAsync } from "../lib/hooks";
import { url } from "../lib/routes";

function Entry({
  release: r,
  index,
  latest,
}: {
  release: AtlasRelease;
  index: number;
  latest: boolean;
}) {
  return (
    <li className={latest ? "latest" : ""}>
      <p className="when">
        {date(r.timestamp)}
        <span>{ago(r.timestamp)}</span>
      </p>
      <div className="stop">
        <details className="group" open={index < 2}>
          <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-3 gap-y-1 [&::-webkit-details-marker]:hidden">
            <span className="text-[1.6rem] leading-tight font-semibold text-heading">
              {r.version}
            </span>
            {latest && <Tag color="#2da44e">Latest</Tag>}
            {r.branch === "nightly" && <Tag brand>Nightly</Tag>}
            {r.branch === "rc" && <Tag brand>Release candidate</Tag>}
            <span className="ml-auto text-[15px] text-muted group-open:hidden">
              Show notes
            </span>
          </summary>
          <div className="pt-4">
            <Untrusted
              className="doc doc-plain max-w-none"
              text={r.changelog ?? ""}
              empty="No notes."
            />
          </div>
        </details>
      </div>
    </li>
  );
}

export function Releases() {
  const { data: list, error } = useAsync(atlasReleases, []);
  const latest = list?.[0];

  return (
    <>
      <PageHead>
        <h1 className="display">Releases</h1>
        <p className="mt-6 max-w-[36em] text-[19px] text-muted">
          A complete history of published neoOMSI updates and changelogs.
          See changes to vehicle physics, map compatibility and performance.
          {" "}<a className="link" href={url("/download/")}>Get the installer</a>.
        </p>
      </PageHead>
      <div className="wrap pb-20 sm:pb-24">
        {error ? (
          <p className="text-muted">Could not load releases. Try again shortly.</p>
        ) : !list ? (
          <p className="text-muted">Loading releases…</p>
        ) : list.length ? (
          <ol className="timeline">
            {list.map((r, i) => (
              <Entry
                key={`${r.branch}/${r.version}`}
                release={r}
                index={i}
                latest={r === latest}
              />
            ))}
          </ol>
        ) : (
          <p className="text-muted">No releases are available yet.</p>
        )}
      </div>
    </>
  );
}
