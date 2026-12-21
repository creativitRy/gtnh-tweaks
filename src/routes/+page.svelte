<script lang="ts">
  import { onMount, tick } from 'svelte';
  import {
    download,
    loadFromUrl,
    selectedVersion,
    selections,
    stargateFilter,
    toggleTweak,
    tweaksByGroup,
    updateUrl,
    validationState,
    zipProgress,
  } from '#lib/stores/appState.ts';
  import { browser } from '$app/env';
  import { GTNH_VERSIONS, GTNH_VERSIONS_LOOKUP } from '@gtnh-tweaks/core';
  import TweakCard from '#lib/components/TweakCard.svelte';
  import ConfigCard from '#lib/components/ConfigCard.svelte';
  import { ALL_TWEAKS } from '#lib/data/tweaks.ts';
  import type { ModToDownload, TweakDef } from '@gtnh-tweaks/core';
  import Icon from '@iconify/svelte';
  import type { PageServerData } from './$types';

  export let data: PageServerData;

  let openGroups: Record<string, boolean> = {};
  let openConfigGroups: Record<string, boolean> = {};
  let menuOpen = false;
  let menuToggleEl: HTMLButtonElement | undefined;
  let activePanel: 'left' | 'right' = 'left';
  let leftHeadingEl: HTMLHeadingElement | undefined;
  let rightHeadingEl: HTMLHeadingElement | undefined;

  function toggleGroup(g: string) {
    openGroups[g] = !openGroups[g];
  }

  async function expandPanel(panel: 'left' | 'right') {
    menuOpen = false;
    activePanel = panel;
    await tick();
    (panel === 'left' ? leftHeadingEl : rightHeadingEl)?.focus();
  }

  function handleWindowKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && menuOpen) {
      menuOpen = false;
      menuToggleEl?.focus();
    }
  }

  $: selectedTweakList = Object.keys($selections)
    .map(id => ALL_TWEAKS.get(id))
    .filter(t => !!t)
    .sort((a, b) => (a?.group || '').toLowerCase().localeCompare((b?.group || '').toLowerCase()));

  $: leftGroupEntries = Object.entries($tweaksByGroup).sort((a, b) =>
    a[0].toLowerCase().localeCompare(b[0].toLowerCase()),
  );

  $: selectedTweaksByGroup = selectedTweakList.reduce(
    (acc, t) => {
      const tweak = t as TweakDef;
      const g = tweak.group || 'Other';
      if (!acc[g]) acc[g] = [];
      acc[g].push(tweak);
      // Ensure config groups are expanded by default
      if (openConfigGroups[g] === undefined) openConfigGroups[g] = true;
      return acc;
    },
    {} as Record<string, TweakDef[]>,
  );

  $: selectedGroupEntries = Object.entries(selectedTweaksByGroup).sort((a, b) =>
    a[0].toLowerCase().localeCompare(b[0].toLowerCase()),
  );

  $: hasAnyErrors = Object.values($validationState || {}).some(errs => (errs?.length || 0) > 0);
  $: tweaksWithErrors = new Set(
    Object.entries($validationState || {})
      .filter(([, errs]) => (errs?.length || 0) > 0)
      .map(([id]) => id),
  );

  function groupHasErrors(groupTweaks: TweakDef[]) {
    return groupTweaks.some(t => tweaksWithErrors.has(t.id));
  }

  $: filesToDownload = selectedTweakList
    .reduce((acc, t) => {
      const tweak = t as TweakDef;
      const config = $selections[tweak.id];
      for (let mod of tweak.filesToDownload ? tweak.filesToDownload($selectedVersion, config) : []) {
        acc.push(mod);
      }
      return acc;
    }, [] as ModToDownload[])
    .sort((a, b) =>
      a.filename.localeCompare(b.filename, undefined, {
        numeric: true,
        sensitivity: 'base',
      }),
    );
  $: filesToDelete = [
    ...selectedTweakList
      .reduce((acc, t) => {
        const tweak = t as TweakDef;
        const config = $selections[tweak.id];
        for (let file of tweak.filesToDelete ? tweak.filesToDelete($selectedVersion, config) : []) {
          acc.add(file);
        }
        return acc;
      }, new Set<string>())
      .values(),
  ].sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  $: isPreviewVersion = GTNH_VERSIONS_LOOKUP.get($selectedVersion)?.preview === true;
  $: if ($zipProgress !== undefined) {
    menuOpen = false;
    activePanel = 'right';
  }

  onMount(() => {
    if (!browser) return;
    let destroyed = false;
    let unsubVersion: (() => void) | undefined;
    let unsubSg: (() => void) | undefined;

    const mobileMedia = window.matchMedia('(max-width: 850px)');
    const onMobileMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) menuOpen = false;
    };
    mobileMedia.addEventListener('change', onMobileMediaChange);

    loadFromUrl().then(() => {
      if (destroyed) return;
      let skipVersion = true;
      unsubVersion = selectedVersion.subscribe(() => {
        if (skipVersion) {
          skipVersion = false;
          return;
        }
        updateUrl();
      });
      let skipSg = true;
      unsubSg = stargateFilter.subscribe(() => {
        if (skipSg) {
          skipSg = false;
          return;
        }
        updateUrl();
      });
    });

    return () => {
      destroyed = true;
      mobileMedia.removeEventListener('change', onMobileMediaChange);
      unsubVersion?.();
      unsubSg?.();
    };
  });
</script>

<svelte:head>
  <title>GTNH Tweaks — GregTech: New Horizons Config & Mod Tweaker</title>
  <meta
    name="description"
    content="Customize GregTech: New Horizons (GTNH) for Minecraft. Tweak configs, then download a ready-to-extract zip."
  />
  <link rel="canonical" href="https://gtnh-tweaks.ctry.dev/" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://gtnh-tweaks.ctry.dev/" />
  <meta property="og:title" content="GTNH Tweaks — GregTech: New Horizons Config & Mod Tweaker" />
  <meta
    property="og:description"
    content="Customize GregTech: New Horizons (GTNH) for Minecraft. Tweak configs, then download a ready-to-extract zip."
  />
  <meta property="og:site_name" content="GTNH Tweaks" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="GTNH Tweaks — GregTech: New Horizons Config & Mod Tweaker" />
  <meta
    name="twitter:description"
    content="Customize GregTech: New Horizons (GTNH) for Minecraft. Tweak configs, then download a ready-to-extract zip."
  />
</svelte:head>

<svelte:window on:keydown={handleWindowKeydown} />

<div class="app-container">
  <header class:menu-open={menuOpen}>
    <div class="container header-inner">
      <h1>GTNH Tweaks</h1>
      <button
        type="button"
        class="menu-toggle"
        bind:this={menuToggleEl}
        aria-expanded={menuOpen}
        aria-controls="header-controls"
        aria-label="Toggle menu"
        on:click={() => (menuOpen = !menuOpen)}
      >
        <Icon icon="mdi:dots-vertical" width="24" height="24" />
      </button>
      <div id="header-controls" class="controls" class:open={menuOpen}>
        <div class="ver-select">
          <label for="version-select">Version:</label>
          {#if isPreviewVersion}
            <span class="preview-badge">PREVIEW VERSION</span>
          {/if}
          <select id="version-select" bind:value={$selectedVersion}>
            {#each GTNH_VERSIONS as v (v.id)}
              <option value={v.id}>{v.id} ({v.date})</option>
            {/each}
          </select>
        </div>

        <div class="filter-check">
          <label>
            <input type="checkbox" bind:checked={$stargateFilter} />
            <span>
              Stargate
              <a href="https://gtnh.miraheze.org/wiki/Stargate#Discord_Role_Requirements" target="_blank">Ru</a><a
                href="https://docs.google.com/document/d/1Iww1FNLkCuun6s6LW7Q6_1Z1aldtxYeRxYOeq_P-vK8/edit?tab=t.0"
                target="_blank"
              >
                les
              </a> (SG) Only
            </span>
          </label>
        </div>

        <div class="preset-select">
          <label for="preset-select">Preset:</label>
          <select id="preset-select">
            <option>Custom</option>
            <option disabled>Coming Soon...</option>
          </select>
        </div>

        <div class="help-links">
          <a
            class="icon-button"
            href={data.props.repository}
            target="_blank"
            rel="noreferrer"
            aria-label="Open gtnh-tweaks on GitHub"
            title="gtnh-tweaks on GitHub"
          >
            <Icon icon="mdi:github" width="25" height="25" />
            <span class="mobile-label">GitHub</span>
          </a>
        </div>
      </div>
    </div>
  </header>

  {#if menuOpen}
    <button
      type="button"
      class="menu-backdrop"
      aria-label="Close menu"
      tabindex="-1"
      on:click={() => (menuOpen = false)}
    ></button>
  {/if}

  <main class="grid" class:left-active={activePanel === 'left'}>
    <section class="panel left" class:minimized={activePanel !== 'left'}>
      <button
        type="button"
        class="panel-strip"
        aria-label="Expand All Tweaks"
        aria-expanded={activePanel === 'left'}
        aria-controls="panel-left-content"
        on:click={() => expandPanel('left')}
      >
        <span class="panel-strip-label" aria-hidden="true">All Tweaks</span>
      </button>

      <div id="panel-left-content" class="panel-content">
        <div class="sticky-header">
          <h2 bind:this={leftHeadingEl} tabindex="-1">All Tweaks</h2>
        </div>
        {#each leftGroupEntries as [group, groupTweaks] (group)}
          <div class="accordion">
            <button class="acc-header" aria-expanded={!!openGroups[group]} on:click={() => toggleGroup(group)}>
              {group}
              <span class="arrow">{openGroups[group] ? '▼' : '▶'}</span>
            </button>

            <div class="acc-body" hidden={!openGroups[group]}>
              {#each [...groupTweaks].sort((a, b) => a.name
                  .toLowerCase()
                  .localeCompare(b.name.toLowerCase())) as tweak (tweak.id)}
                {#if !$stargateFilter || tweak.followsStargateRules !== false}
                  <TweakCard {tweak} on:click={() => toggleTweak(tweak.id)} />
                {/if}
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </section>

    <section class="panel right" class:minimized={activePanel !== 'right'}>
      <button
        type="button"
        class="panel-strip"
        class:error={hasAnyErrors}
        aria-label={`Expand Your Selection (${Object.keys($selections).length})${hasAnyErrors ? ', has errors' : ''}`}
        aria-expanded={activePanel === 'right'}
        aria-controls="panel-right-content"
        on:click={() => expandPanel('right')}
      >
        <span class="panel-strip-label" aria-hidden="true">
          {#if hasAnyErrors}
            <span class="err-ico">⚠️</span>
          {/if}
          Your Selection ({Object.keys($selections).length})
        </span>
      </button>

      <div id="panel-right-content" class="panel-content">
        <div class="sticky-header {hasAnyErrors ? 'error' : ''}">
          <h2 bind:this={rightHeadingEl} tabindex="-1">
            {#if hasAnyErrors}
              <span class="err-ico" aria-hidden="true">⚠️</span>
            {/if}
            Your Selection ({Object.keys($selections).length})
          </h2>
        </div>

        <div class="config-list">
          {#if selectedTweakList.length === 0}
            <div class="empty-state">
              <p>
                Customize your <strong>GregTech: New Horizons (GTNH)</strong> Minecraft modpack with quality-of-life tweaks,
                recommended template config changes, and optional mods.
              </p>
              <p>Select tweaks from the left menu to configure and generate a custom zip.</p>
            </div>
          {:else}
            {#each selectedGroupEntries as [group, groupTweaks] (group)}
              <div class="accordion">
                <button
                  class="acc-header {groupHasErrors(groupTweaks) ? 'error' : ''}"
                  on:click={() => (openConfigGroups[group] = !openConfigGroups[group])}
                >
                  {#if groupHasErrors(groupTweaks)}
                    <span class="err-ico" aria-hidden="true">⚠️</span>
                  {/if}
                  <span class="label">{group}</span>
                  <span class="arrow">{openConfigGroups[group] ? '▼' : '▶'}</span>
                </button>

                {#if openConfigGroups[group]}
                  <div class="acc-body">
                    {#each [...groupTweaks].sort((a, b) => a.name
                        .toLowerCase()
                        .localeCompare(b.name.toLowerCase())) as tweak (tweak.id)}
                      <ConfigCard {tweak} sourceLinkPrefix={data.props.repository} />
                    {/each}
                  </div>
                {/if}
              </div>
            {/each}
          {/if}
        </div>

        <footer>
          {#if $zipProgress !== undefined}
            <div class="modal-backdrop" aria-hidden={$zipProgress === undefined}>
              <div class="modal" role="dialog" aria-modal="true" aria-label="Generating zip">
                <div class="modal-title">Generating Tweaks.zip</div>
                <div class="progress">
                  <div class="bar" style={`width: ${Math.round(($zipProgress || 0) * 100)}%`}></div>
                </div>
                <div class="progress-text">{Math.round(($zipProgress || 0) * 100)}%</div>
                <div class="modal-note">Almost there...</div>
              </div>
            </div>
          {/if}
          <button
            class="btn-primary"
            disabled={Object.keys($selections).length === 0 || hasAnyErrors || $zipProgress !== undefined}
            on:click={() => download($selectedVersion, $selections)}
          >
            Download Tweaks.zip
          </button>
          <div class="download-notes">
            Installation Instructions:
            <br />
            <br />1. Install GTNH v{$selectedVersion} for Java 17-25. Java 8 or CurseForge are NOT supported. (<a
              href="https://www.gtnewhorizons.com/version-history/"
              target="_blank"
            >
              link
            </a>, <a href="https://gtnh.miraheze.org/wiki/Installing_and_Migrating" target="_blank">instructions</a>)
            <br />2. Download the generated gtnh-tweaks.zip file.
            <br />3. Unzip the zip file such that the .minecraft folder is overwritten (there should be a
            gtnh-changes.txt file next to GregTech_de_DE.lang file)
            {#if filesToDownload.length > 0}
              <br />3.5. Download the following files:
              {#each filesToDownload as file (file.filename)}
                <br />- <a href={file.url} target="_blank">{file.filename}</a> ({file.description})
              {/each}
            {/if}
            {#if filesToDelete.length > 0}
              <br />3.75. Delete the following files:
              {#each filesToDelete as file (file)}
                <br />- {file}
              {/each}
            {/if}
          </div>
        </footer>
      </div>
    </section>
  </main>
</div>

<style lang="scss">
  @use '../lib/styles/mixins' as mixins;

  .app-container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    height: 100dvh;
  }

  header {
    padding-block: 1rem;
    padding-inline: 0;
    background: var(--surface-2);
    border-bottom: 1px solid var(--border);

    h1 {
      margin: 0;
      font-size: 1.5rem;
    }

    .controls {
      display: flex;
      gap: 2rem;
      align-items: center;

      label {
        margin-right: 0.5rem;
        font-size: 0.9rem;
        color: var(--text-muted);
      }
    }
  }

  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .menu-toggle,
  .mobile-label,
  .menu-backdrop {
    display: none;
  }

  .ver-select {
    display: flex;
    align-items: center;

    .preview-badge {
      margin-right: 0.5rem;
      padding: 0.1rem 0.4rem;
      border: 1px solid var(--error);
      color: var(--error);
      font-size: 0.75rem;
      font-weight: bold;
      white-space: nowrap;
    }
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    flex: 1;
    min-height: 0;
    overflow: hidden;
    // Reuse the layout container width rule from app.scss
    width: min(var(--max-screen-width), 100% - 2rem);
    margin-inline: auto;
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    display: grid;
    place-items: center;
    z-index: 1000;
    /* prevent closing or interacting with background */
    pointer-events: all;
  }

  .modal {
    background: var(--surface-2);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: 0.5rem;
    padding: 1.25rem 1.25rem 1rem;
    width: min(420px, 92vw);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  }

  .modal-title {
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .progress {
    height: 10px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 999px;
    overflow: hidden;
  }

  .progress .bar {
    height: 100%;
    background: var(--primary);
    width: 0;
    transition: width 120ms ease-out;
  }

  .progress-text {
    text-align: right;
    font-variant-numeric: tabular-nums;
    margin-top: 0.5rem;
    color: var(--text-muted);
  }

  .modal-note {
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: var(--text-muted);
  }

  .panel {
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    padding: 1rem;

    &.left {
      border-right: 1px solid var(--border);
    }

    &.right {
      background: var(--surface);
      display: flex;
      flex-direction: column;
    }
  }

  .panel-strip {
    display: none;
  }

  .panel-content {
    display: contents;
  }

  .accordion {
    margin-bottom: 0.5rem;

    .acc-header {
      @include mixins.button-base;
      width: 100%;
      justify-content: flex-start;
      text-align: left;
      font-weight: bold;

      // Keep arrow pinned to the far right regardless of leading icons
      .arrow {
        margin-left: auto;
      }

      &.error {
        border-color: var(--error);
        color: var(--error);
        background: color-mix(in srgb, var(--error) 12%, var(--surface-3));
      }
    }

    .acc-body {
      padding: 0.5rem 0;

      &[hidden] {
        display: none;
      }
    }
  }

  .sticky-header {
    border-bottom: 1px solid var(--border);
    margin-bottom: 1rem;

    h2 {
      &:focus:not(:focus-visible) {
        outline: none;
      }

      &:focus-visible {
        @include mixins.focus-ring();
      }
    }

    .err-ico {
      margin-right: 0.4rem;
    }

    &.error {
      border-bottom-color: var(--error);

      h2 {
        color: var(--error);
      }
    }
  }

  .config-list {
    flex: 1;
  }

  .panel.right footer {
    margin-top: auto;
    position: sticky;
    bottom: 0;
    background: var(--surface-2);
    border-top: 1px solid var(--border);
    padding: 1rem;

    .download-notes {
      margin-top: 1rem;
      line-height: 1.5;
      //white-space: pre-line;
    }
  }

  .empty-state {
    text-align: left;
    color: var(--text-muted);
    margin-top: 3rem;
    max-width: 37rem;
    margin-inline: auto;

    p {
      margin: 0 0 0.75rem;
    }
  }

  @include mixins.mobile {
    header {
      position: relative;
      padding-block: 0.75rem;

      &.menu-open {
        z-index: 100;
      }

      .controls {
        display: none;

        &.open {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 1rem;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          max-height: calc(100vh - 4.5rem);
          max-height: calc(100dvh - 4.5rem);
          overflow-y: auto;
          padding: 1rem;
          background: var(--surface-2);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);
          z-index: 100;
        }

        label {
          margin-right: 0;
        }
      }
    }

    .menu-toggle {
      display: inline-flex;
      flex-shrink: 0;
      width: 40px;
      height: 40px;
      padding: 0;
    }

    .menu-backdrop {
      display: block;
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      appearance: none;
      z-index: 90;
      border: 0;
      border-radius: 0;
      padding: 0;
      background: rgba(0, 0, 0, 0.45);
      cursor: default;

      &:hover {
        background: rgba(0, 0, 0, 0.45);
        border-color: transparent;
      }
    }

    .ver-select {
      flex-wrap: wrap;
      gap: 0.4rem 0.5rem;

      .preview-badge {
        margin-right: 0;
      }

      select {
        flex: 1 1 100%;
      }
    }

    .preset-select {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .filter-check {
      label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      input[type='checkbox'] {
        flex-shrink: 0;
      }
    }

    .help-links .icon-button {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
    }

    .mobile-label {
      display: inline;
    }

    .grid {
      --strip-width: 2.75rem;
      width: 100%;
      grid-template-columns: var(--strip-width) minmax(0, 1fr);

      &.left-active {
        grid-template-columns: minmax(0, 1fr) var(--strip-width);
      }
    }

    .panel {
      padding: 0.75rem;

      &.left {
        border-right: 0;
      }

      &.minimized {
        padding: 0;
        overflow: hidden;

        .panel-content {
          display: none;
        }

        .panel-strip {
          display: flex;
        }
      }
    }

    .panel-strip {
      width: 100%;
      height: 100%;
      padding: 0.75rem 0;
      border: 0;
      border-radius: 0;
      background: var(--surface-2);
      color: var(--text);
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.95rem;
      overflow: hidden;

      &:hover {
        background: var(--surface-3);
        border-color: transparent;
      }

      &:focus-visible {
        outline-offset: -2px;
      }
    }

    .panel.left.minimized .panel-strip {
      border-right: 1px solid var(--border);

      &:hover {
        border-right-color: var(--border);
      }
    }

    .panel.right.minimized .panel-strip {
      border-left: 1px solid var(--border);

      &:hover {
        border-left-color: var(--border);
      }

      &.error {
        color: var(--error);
        background: color-mix(in srgb, var(--error) 12%, var(--surface-2));
        border-left: 2px solid var(--error);

        &:hover {
          background: color-mix(in srgb, var(--error) 18%, var(--surface-2));
          border-left-color: var(--error);
        }
      }
    }

    .panel-strip-label {
      display: block;
      writing-mode: vertical-rl;
      text-orientation: sideways;
      transform: rotate(180deg);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-height: 100%;

      .err-ico {
        margin-inline-end: 0.35rem;
      }
    }

    .panel.right footer {
      position: static;
      padding: 0.75rem;

      .btn-primary {
        width: 100%;
      }

      .download-notes {
        overflow-wrap: anywhere;
      }
    }
  }
</style>
