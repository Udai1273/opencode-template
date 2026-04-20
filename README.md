# OpenCode Template

A warm, beginner-first OpenCode setup you can actually clone, read, and tweak without feeling like you just opened somebody else's mystery drawer of half-finished experiments.

This repo is a public template built from a real OpenCode workflow: models, MCP servers, plugins, custom skills, and docs that explain not just what is here, but why it made the cut.

If you are brand new to OpenCode, this repo is meant to feel like a friendly tour.

If you already know your way around, this should still be useful as a clean reference you can raid for parts.

## Jump Around

- [Quick Start](#quick-start)
- [Who This Is For](#who-this-is-for)
- [What You Get](#what-you-get)
- [Repo Map](#repo-map)
- [Models and Providers](#models-and-providers)
- [MCP Servers](#mcp-servers)
- [Plugins](#plugins)
- [Skills](#skills)
- [Customization](#customization)
- [Troubleshooting](#troubleshooting)
- [Publishing Safely](#publishing-safely)

## Quick Start

1. Clone this repo.
2. Start with `examples/opencode.minimal.json` if you want the easiest path.
3. Copy it to `~/.config/opencode/opencode.json`.
4. Add your own environment variables for any provider or MCP token.
5. Restart OpenCode.
6. Only add more integrations after the basic setup works.

If you like fuller setups and want multiple integrations on day one, use `examples/opencode.full.json` as your starting point instead.

If you want the local notification plugin too, copy `plugins/notify-on-idle.js` to `~/.config/opencode/plugins/notify-on-idle.js`.

## Who This Is For

This repo is for:

- beginners who want a solid OpenCode starting point
- intermediate users who want to see how a real setup is organized
- curious tinkerers who want useful pieces instead of a giant “copy all of this and pray” bundle

This repo is not trying to convince you to enable everything.

In fact, the happiest path for most people is:

1. start small
2. keep only what earns its place
3. grow the setup slowly

## What You Get

- A sanitized `opencode.json`
- Minimal and full example configs
- A working macOS notification plugin for task completion
- A custom Graphify skill example
- MCP examples with safe placeholders
- Docs that explain what each piece does and when to skip it

## Repo Map

- `opencode.json`: the main template config
- `examples/`: minimal and full starting points
- `mcp/`: MCP-specific files and notes
- `plugins/`: real plugin examples
- `skills/`: custom skill examples
- `docs/`: the beginner-friendly guided tour

If you only want one thing from this repo, that is fine. This is a toolkit, not a loyalty test.

## Models and Providers

The main config keeps things realistic without publishing private infrastructure.

- `opencode.json` shows a clean provider layout
- `docs/models-and-providers.md` explains how to swap in your own provider
- `examples/opencode.minimal.json` gives you a low-friction starting point

Skip custom provider setup if you only want to use built-in or already-supported public providers.

If you are unsure what to do here, leave the provider section alone until the rest of the setup makes sense.

## MCP Servers

This template includes examples for:

- DeepWiki
- Context7
- YouTube transcript
- OpenAI web search
- optional Bitbucket
- optional OpenObserve

If you only want one or two integrations, keep the rest disabled and add them later.

Start here:
- `docs/mcp-servers.md`
- `mcp/README.md`

My advice: start with `Context7` or `DeepWiki`, because they are easier to understand and easier to debug than infrastructure-heavy integrations.

## Plugins

There is one real plugin included: `plugins/notify-on-idle.js`.

It sends a macOS notification when an OpenCode session finishes and uses the session title instead of an opaque ID.

To use it, copy the file to `~/.config/opencode/plugins/notify-on-idle.js` and restart OpenCode. Local plugin files are auto-loaded from that directory. That is separate from the `plugin` array in `opencode.json`, which is for npm or git-based plugins like `superpowers`.

If you are not on macOS, treat it as an example plugin and swap the notification command for your own platform.

More: `docs/plugins.md`

## Skills

The template also includes a custom skill example under `skills/graphify/`.

This is here for people who want their OpenCode setup to be more than just config. It shows how a serious custom skill can live alongside the rest of your setup.

More: `docs/skills.md`

## Customization

You do not need to keep everything.

Good first customizations:

- remove MCPs you do not use
- change the default model
- keep the notification plugin only if you want desktop alerts
- move from the minimal config to the full config slowly

More: `docs/customization.md`

If you ever feel the setup is becoming “impressive” instead of “useful,” trim it.

## Troubleshooting

If something feels off, start with:

- `docs/getting-started.md`
- `docs/troubleshooting.md`

Most problems come from one of three things:

- missing environment variables
- wrong file location
- enabling too much too early

## Publishing Safely

If you fork this and turn it into your own public template, do not push first and clean later.

Use `docs/publishing-checklist.md` and run a separate secret-review pass before any push. That review should look for tokens, internal URLs, personal paths, private org names, and anything else that feels a little too real for GitHub.

That final review is boring right up until the exact moment it saves you from a very public mistake.
