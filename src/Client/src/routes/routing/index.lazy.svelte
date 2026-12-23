<script lang="ts">
    const routes = [
        ["index.svelte", "/", "The landing page"],
        [
            "routing/index.lazy.svelte",
            "/routing",
            "This page, loaded on demand",
        ],
        ["layout.svelte", "every page", "The header around each page"],
        ["[...notfound].svelte", "anything else", "The not found page"],
    ];
</script>

<svelte:head>
    <title>Routing | F# + Svelte</title>
</svelte:head>

<h1>Each file is a page</h1>
<p class="lead">
    Create <code>about.svelte</code> in <code>src/Client/src/routes</code> and
    it is served at <code>/about</code>. sv-router updates the routes while the
    dev server runs, and links written with <code>p("/about")</code> are type checked.
</p>

<div class="table">
    <table>
        <thead>
            <tr><th>File</th><th>Address</th><th>Purpose</th></tr>
        </thead>
        <tbody>
            {#each routes as [file, address, purpose]}
                <tr>
                    <td><code>{file}</code></td>
                    <td><code>{address}</code></td>
                    <td>{purpose}</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<a
    class="button"
    href="https://sv-router.dev/guide/file-based/route-definition"
>
    Read the sv-router guide
</a>

<style>
    .lead {
        margin-top: 1.5rem;
        max-width: 44rem;
    }

    .table {
        margin: 3rem 0 2rem;
        overflow-x: auto;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;
    }

    th,
    td {
        padding: 0.875rem 1.5rem 0.875rem 0;
        border-bottom: 1px solid var(--line);
    }

    th {
        font-weight: 600;
    }

    td:last-child {
        color: var(--text-soft);
    }

    td code {
        white-space: nowrap;
    }

    td:first-child code {
        color: var(--client);
    }
</style>
