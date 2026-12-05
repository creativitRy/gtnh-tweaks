import { defineTweak } from '@gtnh-tweaks/core';

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'TickrateChanger (Mod)',
  link: 'https://www.curseforge.com/minecraft/mc-mods/tickratechanger',
  description: 'Change global tick rate by `/tickrate [tps]` (default is 20)',
  icon: {
    kind: 'image',
    src: 'https://media.forgecdn.net/avatars/thumbnails/17/556/64/64/635665322812189806.png',
    alt: 'TickrateChanger',
  },
  supportedVersions: 'all',
  followsStargateRules: false,
  filesToDownload: () => [
    {
      filename: '.minecraft/mods/TickrateChanger-1.0.2e.jar',
      description: 'Mod',
      url: 'https://www.curseforge.com/api/v1/mods/230233/files/2262282/download',
    },
  ],
  onDownload: async () => {},
});
