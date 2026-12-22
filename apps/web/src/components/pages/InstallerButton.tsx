import { useEffect, useState } from "preact/hooks";
import { PLATFORMS } from "@neoomsi/brand";
import Icon from "../Icon";
import PlatformIcon from "../PlatformIcon";
import { detectInstaller, installerPath } from "../../lib/installer";

export default function InstallerButton() {
  const [detectedKey, setDetectedKey] = useState<string | undefined>(undefined);

  useEffect(() => {
    let active = true;
    detectInstaller(navigator)
      .then((key) => {
        if (active && key) setDetectedKey(key);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const recommended = PLATFORMS.find((build) => build.key === detectedKey);
  const href = recommended && installerPath(recommended.key);

  return recommended && href ? (
    <a href={href} class="btn btn-large gap-2.5">
      <PlatformIcon build={recommended.key} size={20} />
      <span>
        Download for {recommended.family} ({recommended.arch})
      </span>
    </a>
  ) : (
    <a href="#installer-downloads" class="btn btn-large gap-2.5">
      <span>Choose your installer</span>
      <Icon name="keyboard_arrow_down" size={22} />
    </a>
  );
}
