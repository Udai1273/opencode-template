# Models and Providers

This template keeps provider setup realistic but safe.

## What this file is doing

The main config shows the shape of a custom OpenAI-compatible provider without leaking private endpoints or keys.

The model names in this template are intentionally readable placeholders. Replace them with the exact model IDs your provider expects.

## Why this is useful

Beginners usually understand model names long before they understand provider wiring. This doc explains both in plain language.

## What to change first

- replace `https://your-provider.example.com`
- replace `{env:CUSTOM_PROVIDER_API_KEY}` with your own environment variable name if needed
- replace the example model IDs with the real model IDs from your provider

## Skip this if...

Skip custom providers if a built-in public provider already does the job for you.
