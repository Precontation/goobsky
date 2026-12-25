<script lang="ts">
	import { Search } from '@lucide/svelte';

	let searchInput = $state<HTMLInputElement>();

	function handleKeydown(event: KeyboardEvent) {
		// Get ctrl-k or cmnd-k to highlight searchbar
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			searchInput?.focus();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<aside>
	<form action="/search">
		<label class="search-container">
			<Search class="shrink-0" />
			<input bind:this={searchInput} name="q" placeholder="Search" class="w-full" />
		</label>
	</form>
</aside>

<style>
	aside {
		padding-left: 2rem;
		width: 100%;
		display: flex;
		flex-direction: column;
	}

	.search-container {
		width: 100%;
		height: 100%;

		display: flex;
		gap: 1rem;
		padding: 1rem;

		align-items: center;

		background-color: var(--color-background);

		border: 1px solid var(--color-border);

		border-radius: var(--ui-roundness);
	}

	/* Remove the box outline focus thing on input, as we have a custom one */
	input:focus {
		outline: none;
	}

	/* Handle the custom outline */

	/* Hovering */
	.search-container:hover {
		border: 1px solid var(--color-border-hover);
	}

	/* Focused (text area selected) */
	.search-container:focus-within {
		outline: 1px solid var(--color-primary);
	}

	@media (width < 1000px) {
		aside {
			padding-left: 0px;
		}
	}
</style>
