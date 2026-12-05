import { defineTweak } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'MouseSideButtonFix (Mod)',
  link: 'https://github.com/asdflj/MouseSideButtonFix',
  description: 'Use mouse side buttons as a shortcut key. Other keys might need to be pressed for it to work properly.',
  icon: { kind: 'emoji', value: '🖱️' },
  supportedVersions: 'all',
  followsStargateRules: true,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/msbf-v1.0.jar',
      description: 'Mod',
      url: 'https://github.com/asdflj/MouseSideButtonFix/releases/download/v1.0/msbf-v1.0.jar',
    },
  ],
  onDownload: async () => {},
});
