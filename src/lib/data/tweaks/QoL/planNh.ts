import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'PlanNH (Mod)',
  link: 'https://github.com/GTNewHorizons/PlanNH',
  description: 'In-game flowchart editor to plan out complex recipe chains.',
  icon: {
    kind: 'image',
    src: 'https://raw.githubusercontent.com/GTNewHorizons/PlanNH/master/src/main/resources/plannhlogo.png',
    alt: 'PlanNH',
  },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2, gtnhVersionIds.v2_9_3],
  followsStargateRules: true,
  configs: {
    openInSeparateWindow: {
      type: 'checkbox',
      label: 'Open in separate window',
      default: false,
    },
  },
  filesToDownload: (_version, config) => [
    {
      filename: '.minecraft/mods/plannh-0.4.0.jar',
      description: 'Mod',
      url: 'https://github.com/GTNewHorizons/PlanNH/releases/download/0.4.0/plannh-0.4.0.jar',
    },
    ...(config.openInSeparateWindow
      ? [
          {
            filename: '.minecraft/mods/offscreen-0.0.5.jar',
            description: 'Separate window mod (Offscreen)',
            url: 'https://github.com/GTNewHorizons/Offscreen/releases/download/0.0.5/offscreen-0.0.5.jar',
          },
        ]
      : []),
  ],
  onDownload: async () => {},
});
