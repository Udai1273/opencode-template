# MCP Servers

MCP servers are where your setup starts feeling personal.

They are also where things can get messy fast. A good MCP setup makes OpenCode feel sharper. A bad one turns your config into a shrine to good intentions.

## Included examples

- DeepWiki for repo-aware documentation lookup
- Context7 for library docs
- YouTube transcript for pulling video text into workflows
- OpenAI websearch for web research
- Bitbucket and OpenObserve as optional examples

## Why I structured it this way

The main config shows the integration shape. The deeper MCP-specific file lives in `mcp/` so sensitive infrastructure details do not sprawl across the repo.

The point is to make the setup readable.

You should be able to answer these questions quickly:

- What does this MCP do?
- Why is it enabled?
- What do I need to install or configure?
- Can I skip it without breaking the rest of the setup?

## Recommended order for beginners

If you are new, do not wire up all the MCPs at once. Use this order instead:

1. Context7
2. DeepWiki
3. YouTube transcript
4. OpenAI websearch
5. Bitbucket or OpenObserve only if you already know why you need them

## DeepWiki

What it is:
- a repo-aware documentation and codebase explanation MCP

Why keep it:
- great for understanding unfamiliar repositories quickly
- especially nice when you want “how does this repo work?” instead of raw file search

Skip this if:
- you rarely inspect external repositories
- you prefer local code exploration only

## Context7

What it is:
- a library and framework documentation MCP

Why keep it:
- probably the easiest high-value MCP in this template
- helps when you need current docs instead of fuzzy model memory

Skip this if:
- your work rarely depends on external library docs

## YouTube Transcript

What it is:
- turns video transcripts into something OpenCode can work with

Why keep it:
- useful if your workflow includes tutorials, talks, or product breakdown videos

Skip this if:
- you never use YouTube as an input source

## OpenAI Websearch

What it is:
- a research-oriented MCP for current web information

Why keep it:
- helpful when docs are not enough and you need fresh web context

Skip this if:
- you want a purely local or purely static setup

## Bitbucket

What it is:
- an example of a company-style code hosting integration

Why it is disabled by default:
- it depends on your own server details and credentials
- it is not beginner-first unless you already live in Bitbucket

Skip this if:
- you use GitHub only
- you do not need pull request or review workflows inside OpenCode

## OpenObserve

What it is:
- an example observability/logging integration

Why it is disabled by default:
- it is powerful, but it is also the kind of integration most likely to leak private infrastructure if copied carelessly

Skip this if:
- you do not actively debug systems through logs, traces, or metrics

## Safe setup rules

When you add or publish MCP configs:

- use env vars for tokens
- prefer example domains in public repos
- keep optional/internal systems disabled by default
- document what each integration needs before it works

## Skip this if...

Skip any MCP that does not solve a real problem for you. A lean setup is easier to trust and easier to debug.
