import type { DistroId } from "./detect-platform";

const DEVHOME_LATEST =
  "https://github.com/dev-centr/devhome/releases/latest/download";

const VIBRATO_LATEST =
  "https://github.com/dev-centr/vibrato/releases/latest/download";

/**
 * Primary installers (setup EXE) for DevHome (DevCentr Home).
 * Zip is portable-only — see DEVHOME_PORTABLE.
 */
export const DEVHOME_DOWNLOADS: Partial<Record<DistroId, string>> = {
  "windows-x64": `${DEVHOME_LATEST}/DevHome-windows-x64-setup.exe`,
};

/** Portable archives for DevHome — not the installer. */
export const DEVHOME_PORTABLE: Partial<Record<DistroId, string>> = {
  "windows-x64": `${DEVHOME_LATEST}/DevHome-windows-x64.zip`,
};

/**
 * Primary installers (setup EXE) for DevCentr Vibrato.
 * Zip is portable-only — see VIBRATO_PORTABLE.
 */
export const VIBRATO_DOWNLOADS: Partial<Record<DistroId, string>> = {
  "windows-x64": `${VIBRATO_LATEST}/Vibrato-windows-x64-setup.exe`,
};

/** Portable archives for Vibrato — not the installer. */
export const VIBRATO_PORTABLE: Partial<Record<DistroId, string>> = {
  "windows-x64": `${VIBRATO_LATEST}/Vibrato-windows-x64.zip`,
};

export const DEVCENTR_DOWNLOADS = DEVHOME_DOWNLOADS;
export const DEVCENTR_PORTABLE = DEVHOME_PORTABLE;
