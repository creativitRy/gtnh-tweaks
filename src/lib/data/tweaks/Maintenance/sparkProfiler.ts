import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'Spark Profiler (Mod)',
  link: 'https://github.com/GTNewHorizons/sparkNH',
  description: 'Profiling, debugging and latency/TPS source identification tool. Bundled by default in v2.9.3+.',
  icon: {
    kind: 'image',
    src: 'https://spark.lucko.me/assets/logo-inverted-160.png',
    alt: 'Spark Profiler',
  },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2],
  followsStargateRules: true,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/sparkNH-1.0.5.jar',
      description: 'Mod',
      url: 'https://github.com/GTNewHorizons/sparkNH/releases/download/1.0.5/sparkNH-1.0.5.jar',
    },
  ],
  onDownload: async () => {},
});
