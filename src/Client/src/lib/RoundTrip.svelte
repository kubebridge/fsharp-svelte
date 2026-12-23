<script lang="ts">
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

<div class="trip">
    <section class="server">
        <header><strong>F#</strong><code>src/Server/Program.fs</code></header>
        <pre>{serverCode}</pre>
    </section>

    <div class="wire">
        <code>GET /api/hello</code>
        <code class={["status", { failed }]}>{status}</code>
        <button class="button" onclick={fetchData} disabled={loading}>
            Send again
        </button>
    </div>

    <section class="client">
        <header>
            <strong>Svelte</strong><code>
                src/Client/src/lib/RoundTrip.svelte
            </code>
        </header>
        <pre>{clientCode}</pre>
        <p class="message" aria-live="polite">{message}</p>
    </section>
</div>

<style>
    .trip {
        min-width: 0;
        border: 1px solid var(--line);
        border-radius: 16px;
        overflow: hidden;
        background-color: var(--card);
    }

    header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.25rem 1rem;
        padding: 0.75rem 1.5rem;
    }

    header code {
        font-size: 0.8125rem;
        overflow-wrap: anywhere;
    }

    .server header {
        color: var(--server);
        background-color: var(--server-tint);
    }

    .client header {
        color: var(--client);
        background-color: var(--client-tint);
    }

    pre {
        padding: 1.25rem 1.5rem;
        line-height: 1.65;
        overflow-x: auto;
    }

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
