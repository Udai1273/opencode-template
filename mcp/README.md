# MCP Notes

This folder holds MCP-related files used by the template.

Think of it as the “dangerous but useful” corner of the repo: valuable integrations live here, but this is also where secrets and private infrastructure details usually try to sneak in.

## What is here

- `openobserve.config.json`: a publish-safe example for a multi-instance OpenObserve setup
- `examples/`: room for extra MCP-specific examples if you want to expand the template later

## Why it exists

MCPs are usually where an OpenCode setup becomes genuinely useful, but they are also where private infrastructure leaks happen fastest.

This folder keeps those concerns separate from the main `opencode.json` so it is easier to reason about what is public, what is optional, and what still needs your own values.

## Beginner note

If you are not sure whether you need an MCP, you probably do not need it yet.

Start with the ones that improve understanding:

- Context7
- DeepWiki

Move to infrastructure-heavy integrations only when you have a real reason.

## Skip this if...

Skip OpenObserve or Bitbucket entirely if you do not actively use them. The template keeps those integrations optional on purpose.
