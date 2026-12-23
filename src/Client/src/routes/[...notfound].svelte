<script lang="ts">
    import { p, route } from "sv-router/generated";
</script>

<svelte:head>
    <title>Page not found | F# + Svelte</title>
</svelte:head>

<h1>Page not found</h1>
<p class="lead">
    No file in <code>src/Client/src/routes</code> matches
    <code>{route.pathname}</code>.
</p>
<a class="button" href={p("/")}>Back to home</a>

<style>
    .lead {
        margin: 1.5rem 0 2rem;
        overflow-wrap: anywhere;
    }
</style>
