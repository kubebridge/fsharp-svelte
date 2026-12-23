<script lang="ts">
    import CodeBlock from "./CodeBlock.svelte";

    const serverCode = `let indexHandler: HttpHandler =
    fun next ctx ->
        task {
            let model = {
                Text = "Hello World from F#!"
            }
            return! json model next ctx
        }`;

    const clientCode = `let response = await fetch("/api/hello");
let data = (await response.json()) as Server.Message;
message = data.text;`;

    let message = $state("");
    let status = $state("");
    let failed = $state(false);
    let loading = $state(false);

    async function fetchData() {
        loading = true;
        const start = performance.now();
        try {
            let response = await fetch("/api/hello");
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            let data = (await response.json()) as Server.Message;
            message = data.text;
            status = `${response.status} in ${Math.round(performance.now() - start)} ms`;
            failed = false;
        } catch {
            message = "The server did not answer";
            status = "failed";
            failed = true;
        } finally {
            loading = false;
        }
    }

    fetchData();
</script>

<div class="panel">
    <CodeBlock side="server" path="src/Server/Program.fs" code={serverCode} />

    <div class="wire">
        <code>GET /api/hello</code>
        <code class={["status", { failed }]}>{status}</code>
        <button class="button" onclick={fetchData} disabled={loading}>
            Send again
        </button>
    </div>

    <CodeBlock
        side="client"
        path="src/Client/src/lib/RoundTrip.svelte"
        code={clientCode}
    />
    <p class="message" aria-live="polite">{message}</p>
</div>

<style>
    .wire {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem 1rem;
        padding: 0.75rem 1.5rem;
        border-block: 1px solid var(--line);
    }

    .wire .button {
        min-height: 2.25rem;
        padding: 0 0.875rem;
        margin-left: auto;
        font-size: 0.875rem;
    }

    .status {
        color: var(--text-soft);
        font-variant-numeric: tabular-nums;
    }

    .status.failed {
        color: light-dark(#b42318, #ff8f86);
    }

    .message {
        min-height: 5rem;
        padding: 1.25rem 1.5rem 1.5rem;
        border-top: 1px solid var(--line);
        font-size: 1.5rem;
        font-weight: 600;
        line-height: 1.5;
    }
</style>
