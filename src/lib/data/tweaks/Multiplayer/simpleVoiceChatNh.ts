import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'Simple Voice Chat NH (Mod)',
  link: 'https://github.com/Flurben/SimpleVoiceChat-NH',
  description: 'Proximity voice chat.',
  icon: { kind: 'emoji', value: '🎤' },
  supportedVersions: [gtnhVersionIds.v2_9_0, gtnhVersionIds.v2_9_2, gtnhVersionIds.v2_9_3],
  followsStargateRules: true,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/voicechat-1.0.1.jar',
      description: 'Mod',
      url: 'https://github.com/Flurben/SimpleVoiceChat-NH/releases/download/1.0.1/voicechat-1.0.1.jar',
    },
  ],
  onDownload: async () => {},
});
