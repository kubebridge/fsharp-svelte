<script lang="ts">
    type Props = {
        side: "server" | "client";
        path: string;
        code: string;
    };

    let { side, path, code }: Props = $props();

    // Just enough F# and Svelte for the snippets on the landing page
    const token =
        /("[^"]*"|\b[A-Z]\w*|<\/?\w+|\{[#/]\w+|\$\w+|\b(?:let|const|fun|task|return|await|as)\b!?)/;
    const kind = (part: string) => {
        if (part[0] === `"`) return "string";
        if (/^[A-Z]/.test(part)) return "type";
        return /^(let|const|fun|<)/.test(part) ? "declaration" : "keyword";
    };
</script>

<header class={side}>
    <strong>{side === "server" ? "F#" : "Svelte"}</strong>
    <code>{path}</code>
</header>
<pre>{#each code.split(token) as part, i}{#if i % 2}<span class={kind(part)}
                >{part}</span
            >{:else}{part}{/if}{/each}</pre>

<style>
    header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.25rem 1rem;
        padding: 0.75rem 1.5rem;
    }

    header.server {
        color: var(--server);
        background-color: var(--server-tint);
    }

    header.client {
        color: var(--client);
        background-color: var(--client-tint);
    }

    header code {
        font-size: 0.8125rem;
        overflow-wrap: anywhere;
    }

    pre {
        padding: 1.25rem 1.5rem;
        line-height: 1.65;
        overflow-x: auto;
    }

    .declaration {
        color: light-dark(#3451c6, #93a8ff);
    }

    .keyword {
        color: light-dark(#7b3fa0, #c9a0ec);
    }

    .string {
        color: light-dark(#1c6b45, #8fd3a8);
    }

    .type {
        color: light-dark(#8a5a00, #e6c07b);
    }
</style>
