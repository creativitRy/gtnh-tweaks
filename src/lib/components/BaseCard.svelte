<script lang="ts">
  import type { TweakIcon } from '@gtnh-tweaks/core';
  import Icon from '@iconify/svelte';

  export let icon: TweakIcon;
  export let name: string;
  export let description: string = '';
  export let sgState: boolean | undefined = undefined;
  export let as: 'div' | 'button' = 'div';
  export let statusClass: string = '';
  export let selected: boolean = false;
  export let hasConfigs: boolean = false;
  export let link: string | undefined = undefined;
  export let sourceLink: string | undefined = undefined;

  $: sgStateDisplay = sgState === true ? 'Yes' : sgState === false ? 'No' : 'Depends';
</script>

<div
  class={`card ${statusClass} ${selected ? 'selected' : ''} ${as === 'button' ? 'interactive' : ''}`}
  {...as === 'div' ? $$restProps : {}}
>
  {#if as === 'button'}
    <button type="button" class="card-overlay-btn" aria-label={name} aria-pressed={selected} {...$$restProps} on:click
    ></button>
  {/if}
  <div class="summary">
    <div class="icon-col">
      {#if icon.kind === 'image'}
        <img class="icon-img" alt={icon.alt || ''} src={icon.src} />
      {:else}
        <span class="icon-emoji">{icon.value}</span>
      {/if}
    </div>
    <div class="text-col">
      <div class="header">
        <h3>
          {#if link}
            <a href={link} target="_blank" rel="noreferrer">{name}</a>
          {:else}
            {name}
          {/if}
          {#if hasConfigs}
            <span class="cfg-icon" title="Has configuration">⚙️</span>
          {/if}
        </h3>
        <div class="header-meta">
          {#if sourceLink}
            <a href={sourceLink} target="_blank">
              <Icon icon="material-symbols:code" width="24" height="24" />
            </a>
          {/if}
          <span class="sg-badge" data-status={sgStateDisplay}>SG: {sgStateDisplay}</span>
          <slot name="header-actions" />
        </div>
      </div>

      {#if description}
        <p class="desc">{description}</p>
      {/if}
    </div>
  </div>

  <slot />

  <slot name="footer" />
</div>

<style lang="scss">
  @use '../styles/mixins' as mixins;

  .card {
    @include mixins.card-pane();
    @include mixins.card-accent(var(--border));
    @include mixins.interactive-surface;
    @include mixins.card-selectable();

    &.interactive {
      position: relative;
    }

    .card-overlay-btn {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      padding: 0;
      border: 0;
      border-radius: inherit;
      background: transparent;
      cursor: pointer;
      z-index: 1;

      &:hover {
        background: transparent;
        border-color: transparent;
      }
    }

    &.error {
      @include mixins.card-accent(var(--error));
      background: color-mix(in srgb, var(--error) 8%, var(--surface));
    }

    &.warning {
      @include mixins.card-accent(var(--warning));
    }

    &.ok {
      @include mixins.card-accent(var(--success));
    }

    .summary {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 0.8rem;
      align-items: stretch;
    }

    .text-col {
      min-width: 0;
    }

    .icon-col {
      width: 3rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon-img {
      height: 100%;
      width: 100%;
      object-fit: contain;
      object-position: right center;
    }

    .icon-emoji {
      font-size: 2rem;
      line-height: 1;
    }

    .header {
      @include mixins.card-header;

      h3 {
        margin: 0;
        flex-grow: 1;
        min-width: 0;
        overflow-wrap: break-word;
      }

      .header-meta {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }

      a {
        position: relative;
        z-index: 2;

        &:hover {
          color: var(--primary);
        }
      }

      .sg-badge {
        @include mixins.badge();
        white-space: nowrap;
        flex-shrink: 0;

        &[data-status='Yes'] {
          color: var(--success);
        }

        &[data-status='No'] {
          color: var(--error);
        }

        &[data-status='Depends'] {
          color: var(--warning);
        }
      }
    }

    .desc {
      font-size: 0.9rem;
      @include mixins.muted-text;
      margin-bottom: 1rem;
      white-space: pre-line;
      overflow-wrap: break-word;
    }
  }

  .cfg-icon {
    margin-left: 0.4rem;
    font-size: 1.1rem;
  }

  @include mixins.mobile {
    .card {
      padding: 0.75rem;

      .summary {
        gap: 0.5rem;
      }

      .icon-col {
        width: 2rem;
      }

      .icon-emoji {
        font-size: 1.5rem;
      }

      .header {
        flex-wrap: wrap;
        gap: 0.35rem 0.5rem;

        .header-meta {
          gap: 0.35rem;
          margin-left: auto;
        }
      }

      .desc {
        margin-bottom: 0.5rem;
      }
    }
  }
</style>
