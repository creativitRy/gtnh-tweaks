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
    gtnhVersionIds.v2_9_3,
  ],
  followsStargateRules: true,
  filesToDownload: version => {
    if (version === gtnhVersionIds.v2_9_0 || version === gtnhVersionIds.v2_9_2 || version === gtnhVersionIds.v2_9_3) {
      const ctmRelease =
        version === gtnhVersionIds.v2_9_0
          ? { tag: 'weekly-29x-2026-11-30', jar: 'MyCTMLib-1.4.7-290.jar' }
          : { tag: 'weekly-29x-2026-12-14', jar: 'MyCTMLib-1.5.2-292.jar' };
      return [
        {
          filename: '.minecraft/resourcepacks/Modernity-29x-6305996.zip',
          description: 'Resourcepack',
          url: 'https://github.com/ModernityGTNH/Modernity-GTNH/releases/download/weekly-29x-2026-12-14/Modernity-29x-6305996.zip',
        },
        {
          filename: `.minecraft/mods/${ctmRelease.jar}`,
          description: 'Connected textures mod',
          url: `https://github.com/ModernityGTNH/Modernity-GTNH/releases/download/${ctmRelease.tag}/${ctmRelease.jar}`,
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
