import { useState } from "react";
import { PageHead } from "../components/ui";
import { PLATFORMS, SERVERS, visitorBuild, type Build } from "../content/data";
import {
  megabytes,
  releases,
  version,
  type Release,
} from "../lib/github";
import { useAsync } from "../lib/hooks";
import { docPath, url } from "../lib/routes";
import { Icon, PlatformIcon } from "../components/icons";
import { detectInstaller, INSTALLER_PLATFORMS } from "../lib/installer";

type DownloadFile = { href: string; size?: number };

function installer(build: Build): DownloadFile | undefined {
  const platform = INSTALLER_PLATFORMS[build.key];
  if (platform) return { href: url(`/download/installer/${platform}`) };
}

const asset = (release: Release | null | undefined, build: Build) => {
  const file =
    release && `neoOMSI-${version(release)}-${build.key}.${build.ext || "zip"}`;
  const match = release?.assets.find((a) => a.name === file);
  if (match) return { href: match.browser_download_url, size: match.size };
};

const CHANNELS = [
  { key: "stable", name: "Stable", icon: "check_circle" },
  { key: "rc", name: "Release candidate", icon: "flag" },
  { key: "nightly", name: "Nightly", icon: "nights_stay" },
] as const;

type Channel = (typeof CHANNELS)[number]["key"];

const releaseChannel = (release: Release): Channel | undefined => {
  if (!release.prerelease) return "stable";
  if (/-nightly\./i.test(release.tag_name)) return "nightly";
  if (/-rc\.\d+$/i.test(release.tag_name)) return "rc";
};

const newestRelease = (list: Release[], channel: Channel) => {
  const matching =
    list
      .filter((release) => releaseChannel(release) === channel)
      .sort(
        (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at),
      )[0] ?? null;

  if (channel === "rc" && matching) {
    const stable = list.find((r) => releaseChannel(r) === "stable");
    if (
      stable &&
      Date.parse(matching.published_at) <= Date.parse(stable.published_at)
    ) {
      return null;
    }
  }

  return matching;
};

const families = (builds: Build[]) =>
  [...new Set(builds.map((b) => b.family))].map((family) =>
    builds.filter((b) => b.family === family),
  );

function BuildRow({ build, file }: { build: Build; file?: DownloadFile }) {
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-heading">{build.arch}</span>
        <span className="block text-[14.5px] leading-snug text-muted">
          {build.note}
        </span>
      </span>
      {file ? (
        <span className="file-get flex shrink-0 items-center gap-1.5 text-[14px] text-muted">
          {file.size !== undefined && megabytes(file.size)}
          <Icon name="download" size={20} />
        </span>
      ) : (
        <span className="shrink-0 text-[13.5px] text-muted">
          Not in this release
        </span>
      )}
    </>
  );
  return (
    <li>
      {file ? (
        <a
          className="file -mx-3"
          href={file.href}
          download
          aria-label={`Download ${build.family} ${build.arch}${file.size === undefined ? "" : `, ${megabytes(file.size)}`}`}
        >
          {body}
        </a>
      ) : (
        <div className="-mx-3 flex items-center gap-3 px-3 py-2.5">{body}</div>
      )}
    </li>
  );
}

function Tiles({
  builds,
  fileFor,
  mine,
}: {
  builds: Build[];
  fileFor: (build: Build) => DownloadFile | undefined;
  mine?: Build;
}) {
  return families(builds).map((group) => {
    const yours = group[0].family === mine?.family;
    return (
      <div key={group[0].family} className="card flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3 text-heading">
          <span className={yours ? "brand-accent" : ""}>
            <PlatformIcon build={group[0].key} size={26} />
          </span>
          <h3 className="text-[1.2rem]">{group[0].family}</h3>
          {yours && (
            <span className="brand-accent ml-auto rounded-full bg-line px-2.5 py-0.5 text-[13.5px] font-medium">
              Your system
            </span>
          )}
        </div>
        <ul className="space-y-1">
          {group.map((build) => (
            <BuildRow key={build.key} build={build} file={fileFor(build)} />
          ))}
        </ul>
      </div>
    );
  });
}

const detectVisitorInstaller = () => detectInstaller(navigator);

export function Download() {
  const mine = visitorBuild();
  const { data: installerKey } = useAsync(detectVisitorInstaller, []);
  const recommended = PLATFORMS.find((build) => build.key === installerKey);
  const recommendedFile = recommended && installer(recommended);
  const { data: releaseList, error: releaseError } = useAsync(releases, []);
  const [channel, setChannel] = useState<Channel | null>(null);
  const available = CHANNELS.flatMap((entry) => {
    const release = releaseList && newestRelease(releaseList, entry.key);
    return release && SERVERS.some((build) => asset(release, build))
      ? [{ ...entry, release }]
      : [];
  });
  const selected =
    available.find((entry) => entry.key === channel) ?? available[0];

  return (
    <>
      <PageHead>
        <h1 className="display">Download neoOMSI</h1>
        <p className="mt-6 max-w-[38em] text-[19px] text-muted">
          Get the neoOMSI installer for Windows, macOS or Linux. You’ll need an
          existing copy of OMSI 2 for maps, buses and other game assets.
        </p>
        <a
          className="btn mt-8 gap-2"
          href={recommendedFile?.href ?? url("/download/#installer-downloads")}
          download={recommendedFile ? true : undefined}
        >
          <PlatformIcon build={recommended?.key} size={20} />
          {recommendedFile && recommended
            ? `Download for ${recommended.family} (${recommended.arch})`
            : "Choose your installer"}
        </a>
      </PageHead>

      <div className="wrap pb-20 sm:pb-24">
        <section aria-labelledby="installer-downloads">
          <h2 id="installer-downloads" className="section-title scroll-mt-24">
            Installer downloads
          </h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <Tiles builds={PLATFORMS} fileFor={installer} mine={mine} />
          </div>
          <p className="mt-5 max-w-[52em] text-muted">
            Open the installer, choose a game channel and point it to your OMSI 2
            folder. Extract ZIP downloads before opening them. On Linux, make
            the downloaded file executable before running it.
          </p>
        </section>

        <section className="mt-24 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <h2 className="section-title">Dedicated server</h2>
            <p className="mt-3 max-w-[24em] text-[16px] text-muted">
              For hosting a multiplayer session on a separate machine. See the{" "}
              <a className="link" href={docPath("SERVER")}>server guide</a>.
            </p>
          </div>
          <div>
            {available.length > 1 && (
              <div className="mb-5 flex flex-wrap gap-3" role="group" aria-label="Server build channel">
                {available.map((entry) => (
                  <button
                    key={entry.key}
                    type="button"
                    className={`${selected === entry ? "btn" : "btn-quiet"} gap-2`}
                    aria-pressed={selected === entry}
                    onClick={() => setChannel(entry.key)}
                  >
                    <Icon name={entry.icon} size={18} />
                    {entry.name}
                  </button>
                ))}
              </div>
            )}
            {selected ? (
              <>
                <p className="mb-4 text-muted">
                  {selected.name} · {version(selected.release)}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Tiles builds={SERVERS} fileFor={(build) => asset(selected.release, build)} />
                </div>
              </>
            ) : releaseError ? (
              <>
                <p className="mb-4 text-muted">
                  Latest Stable on GitHub. For other channels, see{" "}
                  <a className="link" href="https://github.com/neoOMSI/neoOMSI/releases">GitHub releases</a>.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Tiles builds={SERVERS} fileFor={(build) => ({
                    href: url(`/download/server/${build.key}`),
                  })} />
                </div>
              </>
            ) : (
              <p className="text-muted">
                {releaseList ? "No server builds have been published yet." : "Loading server builds…"}
              </p>
            )}
          </div>
        </section>

        <p className="mt-24 flex items-center gap-2 text-muted">
          <Icon name="history" size={20} />
          <span>
            Looking for previous versions or full changelogs? Visit the{" "}
            <a className="link" href={url("/releases/")}>
              Releases
            </a>{" "}
            page.
          </span>
        </p>
      </div>
    </>
  );
}
