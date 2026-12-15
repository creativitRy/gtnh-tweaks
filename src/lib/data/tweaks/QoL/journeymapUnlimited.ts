import { defineTweak, gtnhVersionIds } from '@gtnh-tweaks/core';

function getJourneyMapVersion(version: string): string {
  if (version === gtnhVersionIds.v2_9_3) return '5.2.24';
  if (version === gtnhVersionIds.v2_9_0 || version === gtnhVersionIds.v2_9_2) return '5.2.23';
  return '5.2.10';
}

// noinspection JSUnusedGlobalSymbols
export default defineTweak({
  name: 'JourneyMap Unlimited',
  link: 'https://gtnh.miraheze.org/wiki/JourneyMap#JourneyMap_Fairplay',
  description: 'View caves and stuff in JourneyMap',
  icon: {
    kind: 'image',
    src: 'https://cdn.modrinth.com/data/lfHFW1mp/a1c571a21a88f6fa59eab67829f216f65ab393ee_96.webp',
    alt: 'journeymap',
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
    const jmVersion = getJourneyMapVersion(version);
    const url =
      jmVersion === '5.2.10'
        ? 'https://cdn.modrinth.com/data/lfHFW1mp/versions/MO9cf9Ur/journeymap-1.7.10-5.2.10-unlimited.jar'
        : `https://github.com/TeamJM/journeymap-legacy/releases/download/${jmVersion}/journeymap-1.7.10-${jmVersion}-unlimited.jar`;
    return [
      {
        filename: `.minecraft/mods/journeymap-1.7.10-${jmVersion}-unlimited.jar`,
        description: 'Mod',
        url,
      },
    ];
  },
  filesToDelete: version => [`.minecraft/mods/journeymap-1.7.10-${getJourneyMapVersion(version)}-fairplay.jar`],
  onDownload: async () => {},
});
