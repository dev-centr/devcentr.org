import type { DistroId } from "./detect-platform";

const LATEST =
  "https://github.com/dev-centr/vibrato/releases/latest/download";

/**
 * Primary installers (setup EXE). Zip is portable-only — see VIBRATO_PORTABLE.
 * Latest-release aliases stay stable across tags; asset names must match CI.
 */
export const VIBRATO_DOWNLOADS: Partial<Record<DistroId, string>> = {
  "windows-x64": `${LATEST}/Vibrato-windows-x64-setup.exe`,
};

/** Portable archives — not the installer. */
export const VIBRATO_PORTABLE: Partial<Record<DistroId, string>> = {
  "windows-x64": `${LATEST}/Vibrato-windows-x64.zip`,
};

export const DEVCENTR_DOWNLOADS = VIBRATO_DOWNLOADS;
export const DEVCENTR_PORTABLE = VIBRATO_PORTABLE;
