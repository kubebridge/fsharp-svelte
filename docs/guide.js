const byId = (id) => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)");

const press = (group, button) => {
    for (const other of group.querySelectorAll("button")) {
        other.setAttribute("aria-pressed", String(other === button));
    }
};

// Request diagram: each step is where the request is, what it carries there, and why
const flows = {
    dev: {
        api: [
            ["browser", "", "The page requests `/api/greet/Ada`."],
            [
                "vite",
                "/api/greet/Ada",
                "The path starts with `/api/`, so it goes on to F#.",
            ],
            [
                "server",
                "/api/greet/Ada",
                "Giraffe finds the route and runs `greetHandler`.",
            ],
            ["vite", "JSON", "The JSON passes back through unchanged."],
            ["browser", "JSON", "Svelte shows the reply on the page."],
        ],
        page: [
            ["browser", "", "You open `/greet/Ada`."],
            [
                "vite",
                "/greet/Ada",
                "It isn't an API call or a file, so Vite sends `index.html`. F# isn't involved.",
            ],
            [
                "browser",
                "index.html",
                "sv-router reads the address and shows `greet/[name].svelte`.",
            ],
        ],
    },
    prod: {
        api: [
            ["browser", "", "The page requests `/api/greet/Ada`."],
            [
                "server",
                "/api/greet/Ada",
                "Giraffe finds the route and runs `greetHandler`.",
            ],
            ["browser", "JSON", "Svelte shows the reply on the page."],
        ],
        page: [
            ["browser", "", "You open `/greet/Ada`."],
            [
                "server",
                "/greet/Ada",
                "It isn't an API call or a file, so F# sends `index.html` from the `public` folder.",
            ],
            [
                "browser",
                "index.html",
                "sv-router reads the address and shows `greet/[name].svelte`.",
            ],
        ],
    },
};

const stage = byId("stage");
const packet = byId("packet");
const node = (name) => stage.querySelector(`[data-node="${name}"]`);
let mode = "dev";
let kind = "api";
let run = 0;

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const centre = (element) =>
    `translate(${element.offsetLeft + element.offsetWidth / 2}px, ${
        element.offsetTop + element.offsetHeight / 2
    }px) translate(-50%, -50%)`;

function draw() {
    const steps = flows[mode][kind];
    node("vite").hidden = mode === "prod";
    byId("server-port").textContent = mode === "prod" ? ":8080" : ":5000";
    byId("steps").replaceChildren(
        ...steps.map(([name, , text]) => {
            const item = document.createElement("li");
            const title = document.createElement("strong");
            const words = document.createElement("p");
            item.dataset.at = name;
            title.textContent = node(name).querySelector("strong").textContent;
            // Text between backticks is code
            words.append(
                ...text.split("`").map((part, i) => {
                    if (i % 2 === 0) return part;
                    const code = document.createElement("code");
                    code.textContent = part;
                    return code;
                }),
            );
            item.append(title, words);
            return item;
        }),
    );
    return steps;
}

async function play() {
    const id = ++run;
    for (const animation of packet.getAnimations()) animation.cancel();
    for (const each of stage.querySelectorAll(".node")) {
        each.classList.remove("active");
    }
    const steps = draw();
    if (still.matches) return;

    const items = byId("steps").children;
    for (const [i, [name, label]] of steps.entries()) {
        if (i > 0) {
            const from = node(steps[i - 1][0]);
            packet.textContent = label;
            items[i - 1].classList.replace("active", "done");
            from.classList.remove("active");
            await packet
                .animate(
                    [
                        { transform: centre(from), opacity: 1 },
                        { transform: centre(node(name)), opacity: 1 },
                    ],
                    { duration: 1100, easing: "ease-in-out" },
                )
                .finished.catch(() => {});
            if (id !== run) return;
        }
        node(name).classList.add("active");
        items[i].classList.add("active");
        await wait(1300);
        if (id !== run) return;
    }
    node(steps.at(-1)[0]).classList.remove("active");
    items[steps.length - 1].classList.remove("active");
}

for (const group of [byId("mode"), byId("kind")]) {
    group.addEventListener("click", ({ target }) => {
        const button = target.closest("button");
        if (!button) return;
        press(group, button);
        if (group.id === "mode") mode = button.value;
        else kind = button.value;
        play();
    });
}

new IntersectionObserver(
    ([entry], observer) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
    },
    { threshold: 0.6 },
).observe(stage);

// Routing explorer
const pages = {
    "index.svelte": ["/", "The landing page."],
    "greet/[name].svelte": [
        "/greet/Ada",
        'Any name works. Here the name parameter is "Ada".',
    ],
    "routing/index.lazy.svelte": [
        "/routing",
        "The code for this page is downloaded when it is needed, which keeps the first load small.",
    ],
    "routing/main/index.svelte": [
        "/routing/main",
        "The page for the main folder. The layout in that folder wraps it too.",
    ],
    "routing/main/sub.svelte": [
        "/routing/main/sub",
        "One level deeper in the address. Both layouts stay in place when you come here from /routing/main.",
    ],
    "[...notfound].svelte": [
        "/no/such/page",
        "Shown when no other file matches the address.",
    ],
};

byId("tree").addEventListener("click", ({ target }) => {
    const button = target.closest("button");
    if (!button) return;
    const file = button.textContent.trim();
    const [address, about] = pages[file];
    press(byId("tree"), button);
    byId("address").textContent = `localhost:3000${address}`;
    byId("file").textContent = file;
    byId("about").textContent = about;
    byId("nest").classList.toggle("on", file.startsWith("routing/main/"));
    if (!still.matches) {
        byId("slot").animate(
            [
                { opacity: 0, transform: "translateY(8px)" },
                { opacity: 1, transform: "none" },
            ],
            { duration: 250, easing: "ease-out" },
        );
    }
});

// Mark the section being read in the contents list
const links = [...document.querySelectorAll(".toc a")];
const sections = links.map((link) => document.querySelector(link.hash));
const mark = () => {
    const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
    const passed = sections.filter(
        (section) => section.getBoundingClientRect().top < innerHeight / 3,
    ).length;
    const current = atEnd ? links.length - 1 : passed - 1;
    links.forEach((link, i) => link.classList.toggle("current", i === current));
};
addEventListener("scroll", mark, { passive: true });
mark();
