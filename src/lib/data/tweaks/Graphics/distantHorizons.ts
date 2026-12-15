import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'Distant Horizons (Mod)',
  link: 'https://github.com/GTNewHorizons/DistantHorizons',
  description: 'See farther.',
  icon: {
    kind: 'image',
    src: 'https://gitlab.com/uploads/-/system/project/avatar/18204078/Distant-Horizons-Transparent.png',
    alt: 'Distant Horizons',
  },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2, gtnhVersionIds.v2_9_3],
  followsStargateRules: true,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/DistantHorizons-3.4.1.0-GTNH.jar',
      description: 'Mod',
      url: 'https://github.com/GTNewHorizons/DistantHorizons/releases/download/3.4.1.0-GTNH/DistantHorizons-3.4.1.0-GTNH.jar',
    },
  ],
  onDownload: async () => {},
});
