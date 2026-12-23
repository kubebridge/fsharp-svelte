<script lang="ts">
    import { p } from "sv-router/generated";
    import Counter from "../lib/Counter.svelte";
    import RoundTrip from "../lib/RoundTrip.svelte";

    const files = [
        ["src/Server/Program.fs", "Add an API route"],
        ["src/Client/src/routes", "Add a page"],
        ["src/Client/src/server.d.ts", "Describe what the API returns"],
    ];

    const commands = [
        ["dotnet fsi build.fsx -t run", "Start both with live reload"],
        ["dotnet fsi build.fsx -t test", "Run the server tests"],
        ["dotnet fsi build.fsx -t bundle", "Build into .deploy"],
    ];
</script>

<svelte:head>
    <title>F# + Svelte</title>
</svelte:head>

<div class="hero">
    <div class="intro">
        <h1>F# on the server, Svelte in the browser</h1>
        <p class="lead">
            A starter for single page apps. Giraffe answers the API calls, Vite
            builds the client, and one command runs them together.
        </p>
        <div class="actions">
            <a class="button server" href={p("/routing")} data-preload>
                Add your first page
            </a>
            <a
                class="button"
                href="https://github.com/kubebridge/fsharp-svelte"
                target="_blank"
                rel="noreferrer"
            >
                View on GitHub
            </a>
        </div>
    </div>
    <RoundTrip />
</div>

{#snippet list(rows: string[][])}
    <dl>
        {#each rows as [term, detail]}
            <div>
                <dt><code>{term}</code></dt>
                <dd>{detail}</dd>
            </div>
        {/each}
    </dl>
{/snippet}

<div class="start">
    <section>
        <h2>Where to start editing</h2>
        {@render list(files)}
    </section>
    <section>
        <h2>Commands</h2>
        {@render list(commands)}
    </section>
    <section>
        <h2>State in a component</h2>
        <p>
            This button keeps its count in <code>$state</code>. Its source is
            <code>src/Client/src/lib/Counter.svelte</code>.
        </p>
        <Counter />
    </section>
</div>

<p class="docs">
    Documentation for
    <a href="https://dotnet.microsoft.com/en-us/languages/fsharp">F#</a>,
    <a href="https://giraffe.wiki">Giraffe</a>,
    <a href="https://svelte.dev">Svelte</a>,
    <a href="https://sv-router.dev">sv-router</a> and
    <a href="https://vite.dev">Vite</a>
</p>

<style>
    .hero {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
        gap: clamp(2rem, 5vw, 6rem);
        align-items: center;
    }

    .lead {
        margin-top: 1.5rem;
    }

    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-top: 2rem;
    }

    .start {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
        gap: 3rem clamp(2rem, 4vw, 5rem);
        margin-top: clamp(4rem, 8vw, 7rem);
    }

    .start p {
        margin: 0.75rem 0 1.25rem;
        color: var(--text-soft);
    }

    dl {
        margin-top: 0.75rem;
    }

    dl div {
        padding: 0.75rem 0;
        border-bottom: 1px solid var(--line);
    }

    dl div:last-child {
        border-bottom: 0;
    }

    code {
        overflow-wrap: anywhere;
    }

    dd {
        color: var(--text-soft);
    }

    .docs {
        margin-top: 4rem;
        color: var(--text-soft);
    }

    @media (max-width: 60rem) {
        .hero {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>
