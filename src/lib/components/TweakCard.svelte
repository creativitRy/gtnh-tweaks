<script lang="ts">
  import type { TweakDef } from '@gtnh-tweaks/core';
  import { selections } from '#lib/stores/appState.ts';
  import BaseCard from '#lib/components/BaseCard.svelte';

  export let tweak: TweakDef;

  $: isSelected = !!$selections[tweak.id];
  $: sgState = tweak.followsStargateRules === true ? true : tweak.followsStargateRules === false ? false : undefined;
</script>

<BaseCard
  as="button"
  type="button"
  selected={isSelected}
  icon={tweak.icon}
  name={tweak.name}
  link={tweak.link}
  description={tweak.description}
  {sgState}
  hasConfigs={!!tweak.configs}
  on:click
></BaseCard>
