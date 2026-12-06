<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
</svelte:head>

{@render children()}

<style>
  :global(body) { background: #FFFFFF; color: #333333; }
  :global(.card) { background-color: #F5F5F5; border-color: #E5E5E5; }
  :global(.btn-primary) {
    --bs-btn-color: #49301F;
    --bs-btn-bg: #F6C5A2;
    --bs-btn-border-color: #F6C5A2;
    --bs-btn-hover-color: #49301F;
    --bs-btn-hover-bg: #F2B58B;
    --bs-btn-hover-border-color: #F2B58B;
    --bs-btn-active-color: #49301F;
    --bs-btn-active-bg: #EFA77A;
    --bs-btn-active-border-color: #EFA77A;
    --bs-btn-disabled-color: #49301F;
    --bs-btn-disabled-bg: #F6C5A2;
    --bs-btn-disabled-border-color: #F6C5A2;
    --bs-btn-focus-shadow-rgb: 224, 155, 107;
  }
  :global(.btn-outline-primary) {
    --bs-btn-color: #8D4C28;
    --bs-btn-border-color: #E9AE87;
    --bs-btn-hover-color: #49301F;
    --bs-btn-hover-bg: #F6C5A2;
    --bs-btn-hover-border-color: #F6C5A2;
    --bs-btn-active-color: #49301F;
    --bs-btn-active-bg: #F2B58B;
    --bs-btn-active-border-color: #F2B58B;
    --bs-btn-focus-shadow-rgb: 224, 155, 107;
  }
  :global(.text-primary) { color: #8D4C28 !important; }
  :global(.text-bg-primary) { color: #49301F !important; background-color: #F6C5A2 !important; }
  :global(.alert-info) {
    --bs-alert-color: #6A4028;
    --bs-alert-bg: #FFF2E8;
    --bs-alert-border-color: #F2D3BD;
  }
  :global(.form-control:focus), :global(.form-select:focus) {
    border-color: #E9AE87;
    box-shadow: 0 0 0 0.2rem rgba(233, 174, 135, 0.25);
  }
</style>
