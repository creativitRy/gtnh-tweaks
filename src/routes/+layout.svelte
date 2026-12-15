<script lang="ts">
  import '../app.scss';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href="https://www.gtnewhorizons.com/favicon.svg" />
</svelte:head>

{@render children()}
