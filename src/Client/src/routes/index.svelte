<script lang="ts">
    import { p } from "sv-router/generated";
    import CodeBlock from "../lib/CodeBlock.svelte";
    import Counter from "../lib/Counter.svelte";
    import counterSource from "../lib/Counter.svelte?raw";
    import RoundTrip from "../lib/RoundTrip.svelte";

    const edits = [
        ["Add an API route", "src/Server/Program.fs"],
        ["Add a page", "src/Client/src/routes"],
        ["Change this page", "src/Client/src/routes/index.svelte"],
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

<div class="start">
    <section>
        <h2>Where to start editing</h2>
        <dl>
            {#each edits as [task, path]}
                <div>
                    <dt>{task}</dt>
                    <dd><code>{path}</code></dd>
                </div>
            {/each}
        </dl>
    </section>
    <div class="panel">
        <CodeBlock
            side="client"
            path="src/Client/src/lib/Counter.svelte"
            code={counterSource.trim()}
        />
        <div class="result">
            <Counter />
        </div>
    </div>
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
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(2rem, 4vw, 5rem);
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
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(2rem, 4vw, 5rem);
        align-items: center;
        margin-top: clamp(4rem, 8vw, 7rem);
    }

    h2 {
        font-size: clamp(1.625rem, 2.6vw, 2.25rem);
        line-height: 1.2;
        letter-spacing: -0.01em;
    }

    dl {
        margin-top: 1.5rem;
    }

    dl div {
        padding: 1rem 0;
        border-top: 1px solid var(--line);
    }

    dt {
        font-weight: 600;
    }

    dd {
        color: var(--text-soft);
        overflow-wrap: anywhere;
    }

    .result {
        padding: 1.25rem 1.5rem;
        border-top: 1px solid var(--line);
    }

    .docs {
        margin-top: 4rem;
        color: var(--text-soft);
    }

    @media (max-width: 60rem) {
        .hero,
        .start {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>
