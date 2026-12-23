// Just enough F#, Svelte and shell for the snippets on these pages
{
    const token =
        /(``[^`]+``|"[^"]*"|`[^`]*`|\b[A-Z]\w*|<\/?\w+|\{[#/:]\w+|\$\w+|\b(?:let|const|fun|type|function|async|import|from|task|return|await|as|if|throw|new)\b!?|^(?:npx|npm|cd|dotnet|docker)\b| --?[a-z][\w-]*)/m;
    const kind = (part) => {
        if (/^["`]/.test(part)) return "string";
        if (/^[A-Z]/.test(part)) return "type";
        return /^(let|const|fun|type|function|npx|npm|cd|dotnet|docker|<)/.test(
            part,
        )
            ? "declaration"
            : "keyword";
    };
    for (const pre of document.querySelectorAll("pre")) {
        const parts = pre.textContent.split(token).map((part, i) => {
            if (i % 2 === 0) return part;
            const span = document.createElement("span");
            span.className = kind(part);
            span.textContent = part;
            return span;
        });
        pre.replaceChildren(...parts);
    }
}
