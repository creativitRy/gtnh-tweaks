import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'Modernity-GTNH (Resourcepack)',
  link: 'https://github.com/ModernityGTNH/Modernity-GTNH',
  description: 'Resourcepack for modern textures. You need to select this resource pack manually ingame.',
  icon: {
    kind: 'image',
    src: 'https://static.wikitide.net/gtnhwiki/thumb/6/61/Pack-ABKQPO.png/64px-Pack-ABKQPO.png',
    alt: 'modernity-gtnh',
  },
  supportedVersions: [
    gtnhVersionIds.v2_8_0,
    gtnhVersionIds.v2_8_1,
    gtnhVersionIds.v2_8_2,
    gtnhVersionIds.v2_8_3,
    gtnhVersionIds.v2_8_4,
    gtnhVersionIds.v2_9_0,
    gtnhVersionIds.v2_9_2,
  ],
  followsStargateRules: true,
  filesToDownload: version => {
    if (version === gtnhVersionIds.v2_9_0 || version === gtnhVersionIds.v2_9_2) {
      const myCtmLibJar = version === gtnhVersionIds.v2_9_0 ? 'MyCTMLib-1.4.7-290.jar' : 'MyCTMLib-1.4.9-291.jar';
      return [
        {
          filename: '.minecraft/resourcepacks/Modernity-29x-0091c77.zip',
          description: 'Resourcepack',
          url: 'https://github.com/ModernityGTNH/Modernity-GTNH/releases/download/weekly-29x-2026-11-30/Modernity-29x-0091c77.zip',
        },
        {
          filename: `.minecraft/mods/${myCtmLibJar}`,
          description: 'Connected textures mod',
          url: `https://github.com/ModernityGTNH/Modernity-GTNH/releases/download/weekly-29x-2026-11-30/${myCtmLibJar}`,
        },
      ];
    }

    return [
      {
        filename: '.minecraft/resourcepacks/Modernity-GTNH-28x-Fix.zip',
        description: 'Resourcepack',
        url: 'https://github.com/ABKQPO/Modernity-GTNH/releases/download/v1.5.9/Modernity-GTNH-28x-Fix.zip',
      },
      {
        filename: '.minecraft/mods/MyCTMLib-v1.2.5_28x.jar',
        description: 'Connected textures mod',
        url: 'https://github.com/ABKQPO/Modernity-GTNH/releases/download/v1.5.9/MyCTMLib-v1.2.5_28x.jar',
      },
    ];
  },
  onDownload: async () => {},
});
