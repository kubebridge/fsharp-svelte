<script lang="ts">
    import type { Snippet } from "svelte";
    import { isActiveLink } from "sv-router";
    import { p } from "sv-router/generated";
    import svelteLogo from "../assets/svelte.svg";
    import fsharpLogo from "/fsharp.svg";

    let { children }: { children: Snippet } = $props();
</script>

<header>
    <a class="brand" href={p("/")}>
        <img src={fsharpLogo} alt="" />
        <img src={svelteLogo} alt="" />
        <span>F# + Svelte</span>
    </a>
    <nav>
        <a href={p("/")} {@attach isActiveLink()}>Home</a>
        <a href={p("/routing")} data-preload {@attach isActiveLink()}>
            Routing
        </a>
    </nav>
</header>

<main>
    {@render children()}
</main>

<style>
    header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem 1.5rem;
        padding: 1rem var(--gutter);
    }

    .brand {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 600;
        text-decoration: none;
    }

    .brand img {
        height: 1.75rem;
    }

    .brand span {
        margin-left: 0.25rem;
    }

    nav {
        display: flex;
        gap: 0.25rem;
    }

    nav a {
        padding: 0.375rem 0.875rem;
        border-radius: 8px;
        font-weight: 500;
        text-decoration: none;
        color: var(--text-soft);
        transition: background-color 150ms var(--ease);
    }

    nav a:hover,
    nav a:global(.is-active) {
        color: var(--text);
        background-color: var(--raised);
    }

    main {
        padding: clamp(2rem, 5vw, 4.5rem) var(--gutter) 5rem;
    }
</style>
