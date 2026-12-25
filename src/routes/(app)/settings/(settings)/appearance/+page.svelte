<script lang="ts">
	import FullPageSpinner from '$lib/components/ui/FullPageSpinner.svelte';
	import SettingsRadioGroup from '$lib/components/ui/SettingsRadioGroup.svelte';
	import { RotateCcw } from '@lucide/svelte';

	import { onMount } from 'svelte';

	let theme = $state('dark');

	const defaultHex = '#417025';
	let accentHex = $state(defaultHex);

	let roundness = $state('square');
	let postPadding = $state('normal');
	let font = $state('theme');
	let fontSize = $state('normal');

	let loading = $state(true);

	// Load stored user settings when the component mounts in the browser
	// If not found it just sets it to itself aka defaults
	onMount(() => {
		theme = localStorage.getItem('theme') ?? theme;
		accentHex = localStorage.getItem('accentHex') ?? defaultHex;
		roundness = localStorage.getItem('roundness') ?? roundness;
		postPadding = localStorage.getItem('postPadding') ?? postPadding;
		font = localStorage.getItem('font') ?? font;
		fontSize = localStorage.getItem('fontSize') ?? fontSize;
		loading = false;
	});

	$effect(() => {
		if (loading) return;
		localStorage.setItem('theme', theme);

		const themeToSet =
			theme === 'system'
				? window.matchMedia('(prefers-color-scheme: dark)').matches
					? 'dark'
					: 'light'
				: theme;

		document.documentElement.dataset.theme = themeToSet;
	});

	$effect(() => {
		if (loading) return;
		localStorage.setItem('accentHex', accentHex);

		document.documentElement.style.setProperty('--theme-primary', accentHex);
	});

	$effect(() => {
		if (loading) return;
		localStorage.setItem('roundness', roundness);

		document.documentElement.dataset.roundness = roundness;
	});

	$effect(() => {
		if (loading) return;
		localStorage.setItem('postPadding', postPadding);

		document.documentElement.dataset.postPadding = postPadding;
	});

	$effect(() => {
		if (loading) return;
		localStorage.setItem('font', font);

		document.documentElement.dataset.font = font;
	});

	$effect(() => {
		if (loading) return;
		localStorage.setItem('fontSize', fontSize);

		document.documentElement.dataset.fontSize = fontSize;
	});
</script>

{#if loading}
	<FullPageSpinner />
{:else}
	<div class="mb-4 flex w-full flex-col gap-2 border-b border-border px-8 pb-4">
		<h2>Theme</h2>
		<div class="flex">
			<SettingsRadioGroup
				items={[
					{ name: 'Light', value: 'light' },
					{ name: 'Dark', value: 'dark' },
					{ name: 'System', value: 'system' }
				]}
				bind:value={theme}
				name="theme"
			/>
		</div>
	</div>

	<div class="mb-4 flex flex-col gap-2 border-b border-border px-8 pb-4">
		<h2>Color Scheme</h2>
		<div class="flex gap-4">
			<input type="color" bind:value={accentHex} />
			{#if accentHex != defaultHex}
				<button
					class="cursor-pointer"
					onclick={() => {
						accentHex = defaultHex;
					}}
					><RotateCcw />
				</button>
			{/if}
		</div>
	</div>

	<div class="mb-4 flex w-full max-w-full flex-col gap-2 border-b border-border px-8 pb-4">
		<h2>Roundness</h2>
		<SettingsRadioGroup
			items={[
				{ name: 'Square', value: 'square' },
				{ name: 'Small', value: 'round' },
				{ name: 'Medium', value: 'rounder' },
				{ name: 'Large', value: 'roundest' },
				{ name: "...don't", value: 'dont' }
			]}
			bind:value={roundness}
			name="roundness"
		/>
	</div>

	<div class="mb-4 flex w-full flex-col gap-2 border-b border-border px-8 pb-4">
		<div>
			<h2>Post Padding</h2>
			<span class="text-text-muted">The spacing around the actual post</span>
		</div>
		<SettingsRadioGroup
			items={[
				{ name: 'Small', value: 'small' },
				{ name: 'Normal', value: 'normal' },
				{ name: 'Large', value: 'large' }
			]}
			bind:value={postPadding}
			name="post-padding"
		/>
	</div>

	<div class="mb-4 flex w-full flex-col gap-2 px-8">
		<h2>Font</h2>
		<SettingsRadioGroup
			items={[
				{ name: 'System', value: 'system' },
				{ name: 'Theme', value: 'theme' }
			]}
			bind:value={font}
			name="font"
		/>
	</div>

	<div class="mb-4 flex w-full flex-col gap-2 px-8">
		<h2>Font Size</h2>
		<SettingsRadioGroup
			items={[
				{ name: 'Small', value: 'small', class: 'text-xs' },
				{ name: 'Normal', value: 'normal', class: 'text-sm' },
				{ name: 'Large', value: 'large', class: 'text-xl' }
			]}
			bind:value={fontSize}
			name="font-size"
		/>
	</div>
{/if}
