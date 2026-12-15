import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'WorldEdit (Mod)',
  link: 'https://github.com/GTNewHorizons/worldedit-gtnh',
  description:
    'Large-scale building mod. Stargate role-compatible if used for creative purposes and not for functional purposes.',
  icon: {
    kind: 'image',
    src: 'https://media.forgecdn.net/avatars/thumbnails/308/38/256/256/637390518698344085.png',
    alt: 'WorldEdit',
  },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2, gtnhVersionIds.v2_9_3],
  followsStargateRules: true,
  configs: {
    showGui: {
      type: 'checkbox',
      label: 'Show GUI',
      default: true,
    },
  },
  filesToDownload: (_version, config) => [
    {
      filename: '.minecraft/mods/worldedit-1.0.2.jar',
      description: 'Mod',
      url: 'https://github.com/GTNewHorizons/worldedit-gtnh/releases/download/1.0.2/worldedit-1.0.2.jar',
    },
    ...(config.showGui
      ? [
          {
            filename: '.minecraft/mods/WorldEditCuiFe-v1.0.7-mf-1.7.10-10.13.4.1566.jar',
            description: 'WorldEdit GUI mod',
            url: 'https://www.curseforge.com/api/v1/mods/242932/files/2390420/download',
          },
        ]
      : []),
  ],
  onDownload: async () => {},
});
