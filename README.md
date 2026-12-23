# F# Svelte Starter Project

<img src="./src/Client/public/fsharp-svelte.svg" height="200">


This project is a starter template to build Single Page Applications using F# (Giraffe) and Svelte. It is bundled together with a Fake script

Website: https://kubebridge.github.io/fsharp-svelte/

Guide: https://kubebridge.github.io/fsharp-svelte/guide.html

## Tools
- [FSharp](https://dotnet.microsoft.com/en-us/languages/fsharp)
- [Svelte](https://svelte.dev)
- [Giraffe](https://giraffe.wiki/)
- [sv-router](https://sv-router.dev/)
- [Vite](https://vite.dev/)
- [Fake](https://fake.build/index.html)

# Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) 22.12 or later

# Running

1. Run `npx degit kubebridge/fsharp-svelte my-app`
2. Run `cd my-app`
3. Run `dotnet fsi build.fsx -t run`
4. Navigate to http://localhost:3000

# Adding pages

Each `.svelte` file in `src/Client/src/routes` becomes a page, so `about.svelte` is served at `/about`. See the [sv-router guide](https://sv-router.dev/guide/file-based/route-definition) for layouts, parameters and lazy loading.

# Testing

Run the server tests with

```bash
dotnet fsi build.fsx -t test
```

# Building

## Bundle
You can build and bundle the application with the following command

```bash
dotnet fsi build.fsx -t bundle
```
Then you can copy the output bundle from `./.deploy`

## Docker

You can build a docker image using

```bash
docker build -t fsharp-svelte .
```

and then run it using

```bash
docker run -it -p 8080:8080 fsharp-svelte
```

Then visit http://localhost:8080
