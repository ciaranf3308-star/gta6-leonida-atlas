// Shared output-dir helper for the probe gate (CI move, v0.34.2).
// Every probe that writes screenshots or logs takes its base from
// VICEWIRE_PROBE_OUT when set and falls back to the local
// hidden_files dir otherwise. On a CI runner /home/hatch does not
// exist, so the hardcoded local paths would fail at mkdirSync —
// this is the one place that rule lives. Same assertions everywhere;
// only the path is configurable. Call sites keep their `${OUT}name`
// shape, so the returned path carries a trailing separator.
import { join, sep } from 'node:path';

const LOCAL_BASE =
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/';

export function probeOut(subdir) {
  const base = process.env.VICEWIRE_PROBE_OUT;
  const dir = base ? join(base, subdir) : join(LOCAL_BASE, subdir);
  return dir.endsWith(sep) ? dir : dir + sep;
}

// Persistent browser profiles (harness demos + demo-f-album).
// Same rule: job-local under VICEWIRE_PROBE_OUT on CI, the shared
// ~/.v032-profiles dir for local runs.
export function probeProfile(name) {
  const base = process.env.VICEWIRE_PROBE_OUT;
  return base ? join(base, 'profiles', name) : join('/home/hatch/.v032-profiles', name);
}
