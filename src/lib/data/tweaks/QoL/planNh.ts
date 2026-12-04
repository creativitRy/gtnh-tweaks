import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'PlanNH (Mod)',
  description: 'In-game flowchart editor to plan out complex recipe chains.',
  icon: {
    kind: 'image',
    src: 'https://raw.githubusercontent.com/GTNewHorizons/PlanNH/master/src/main/resources/plannhlogo.png',
    alt: 'PlanNH',
  },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2],
  followsStargateRules: true,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/plannh-0.3.6.jar',
      description: 'Mod',
      url: 'https://github.com/GTNewHorizons/PlanNH/releases/download/0.3.6/plannh-0.3.6.jar',
    },
  ],
  onDownload: async () => {},
});
