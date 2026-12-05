import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'TaskNH (Mod)',
  link: 'https://github.com/GTNewHorizons/TaskNH',
  description: 'In-game task management for players.',
  icon: { kind: 'emoji', value: '📋' },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2],
  followsStargateRules: true,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/tasknh-0.15.4.jar',
      description: 'Mod',
      url: 'https://github.com/GTNewHorizons/TaskNH/releases/download/0.15.4/tasknh-0.15.4.jar',
    },
  ],
  onDownload: async () => {},
});
