import type { DistroId } from "./detect-platform";

/**
 * DevCentr Home currently ships from the dev-centr/vibrato repository under its earlier
 * Vibrato file names. Update LATEST and the asset names when the repo and installer are renamed.
 */
const LATEST = "https://github.com/dev-centr/vibrato/releases/latest/download";

/** Primary installers (setup EXE). Zip is portable-only, see HOME_PORTABLE. */
export const HOME_DOWNLOADS: Partial<Record<DistroId, string>> = {
  "windows-x64": `${LATEST}/Vibrato-windows-x64-setup.exe`,
};

/** Portable archives, not the installer. */
export const HOME_PORTABLE: Partial<Record<DistroId, string>> = {
  "windows-x64": `${LATEST}/Vibrato-windows-x64.zip`,
};

export const DEVCENTR_DOWNLOADS = HOME_DOWNLOADS;
export const DEVCENTR_PORTABLE = HOME_PORTABLE;
