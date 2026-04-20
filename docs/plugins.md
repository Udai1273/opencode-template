# Plugins

This template includes one plugin on purpose.

It is a local file-based plugin, not a remote package plugin.

## How to install it

1. Create the directory `~/.config/opencode/plugins/` if it does not exist.
2. Copy `plugins/notify-on-idle.js` into that directory.
3. Restart OpenCode.

OpenCode auto-loads local plugin files from that folder.

## Local plugins vs `plugin` array

- `~/.config/opencode/plugins/*.js`: local plugins you keep as files
- `opencode.json -> plugin`: npm or git-installed plugins such as `superpowers`

They are related, but not the same mechanism.

## notify-on-idle

What it does:
- watches for `session.idle`
- fetches the session title
- shows a macOS notification with a sound

Why it is here:
- it is useful
- it is easy to understand
- it demonstrates the OpenCode plugin event model in a tiny file

## Running the test

This repo uses Bun for the plugin test.

Run:

```bash
bun test plugins/notify-on-idle.test.js
```

You only need Bun if you want to run or extend the test locally.

Skip this if you do not need notifications or you are on a non-macOS platform.
