# Customization

The best OpenCode setup is not the biggest one. It is the one you actually trust.

## Easy wins

- change the default model
- remove integrations you never touch
- keep the notification plugin only if it earns its place
- start from minimal before moving to full

## If you want to test changes

This repo includes one small Bun test for the notification plugin.

Run:

```bash
bun test plugins/notify-on-idle.test.js
```

If you are only editing docs or JSON, you do not need Bun just to use the template.

## Good rule of thumb

If you cannot explain why a thing is enabled, it probably does not belong in your first version of the setup.
