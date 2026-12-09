import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'FlashbackNH (Mod)',
  link: 'https://github.com/Flurben/FlashbackNH',
  description: 'Record your gameplay, play it back, and create cinematic shots (like replay mod).',
  icon: { kind: 'emoji', value: '🎥' },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2],
  followsStargateRules: true,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/flashbacknh-0.6.3.jar',
      description: 'Mod',
      url: 'https://github.com/Flurben/FlashbackNH/releases/download/0.6.3/flashbacknh-0.6.3.jar',
    },
  ],
  onDownload: async () => {},
});
