export const gtnhVersionIds = {
  v2_9_3: '2.9.3',
  v2_9_2: '2.9.2',
  v2_9_0: '2.9.0',
  v2_8_4: '2.8.4',
  v2_8_3: '2.8.3',
  v2_8_2: '2.8.2',
  v2_8_1: '2.8.1',
  v2_8_0: '2.8.0',
};

export type GtnhVersion = {
  id: string;
  date: string;
  gitCommit: string;
  preview?: boolean;
};

// gitCommit is to https://github.com/GTNewHorizons/GT-New-Horizons-Modpack/releases
export const GTNH_VERSIONS: GtnhVersion[] = [
  { id: gtnhVersionIds.v2_9_3, date: '2026-12-13', gitCommit: '3d40134d616edcde87d4d42d434e2b7d0617fdeb' },
  { id: gtnhVersionIds.v2_9_2, date: '2026-11-25', gitCommit: '9372f3afde6c7140ee27715c3e388587e8f7d6a4' },
  { id: gtnhVersionIds.v2_9_0, date: '2026-10-31', gitCommit: '79f9a03b5dd9e492d28998b9dee0ea1d1822a6b1' },
  { id: gtnhVersionIds.v2_8_4, date: '2025-12-23', gitCommit: '7cc3067925d133e9bd4051675fff5ce7576317c2' },
  { id: gtnhVersionIds.v2_8_3, date: '2025-12-12', gitCommit: 'e7c5b9805dd2cedb7c56bf2b55d9eb44fc6224d0' },
  { id: gtnhVersionIds.v2_8_2, date: '2025-12-07', gitCommit: 'ef9f08003e5f0348321489bd49474cb305f5698b' },
  { id: gtnhVersionIds.v2_8_1, date: '2025-10-20', gitCommit: 'cda79d034fee2063811fe4c1a46320ad44fc8f02' },
  { id: gtnhVersionIds.v2_8_0, date: '2025-09-27', gitCommit: 'c3ba07ccba1b772777f6fc57e53bb70c8547adb7' },
];

export const DEFAULT_VERSION_ID = gtnhVersionIds.v2_9_3;

export const GTNH_VERSIONS_LOOKUP = new Map(GTNH_VERSIONS.map(v => [v.id, v]));
