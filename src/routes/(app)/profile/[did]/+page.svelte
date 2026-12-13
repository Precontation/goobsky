<script>
	import { page } from '$app/state';
	import Feed from '$lib/components/feed/Feed.svelte';
	import NoteElement from '$lib/components/ui/notes/NoteElement.svelte';
</script>

<NoteElement
	title="Viewing Posts"
	content={'Posts for some user im honestly too lazy to code a simple fetch request im sorry'}
></NoteElement>
<Feed feedType="profile" feedData={page.params.did} />
