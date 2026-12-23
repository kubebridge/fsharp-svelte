<script lang="ts">
    type Props = {
        side: "server" | "client";
        path: string;
        code: string;
    };

    let { side, path, code }: Props = $props();
</script>

<header class={side}>
    <strong>{side === "server" ? "F#" : "Svelte"}</strong>
    <code>{path}</code>
</header>
<pre>{code}</pre>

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
</style>
