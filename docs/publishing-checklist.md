# Publishing Checklist

Use this before any public push.

## Manual review

- check for API keys
- check for tokens and PATs
- check for internal URLs and hostnames
- check for local absolute paths
- check for personal emails and usernames
- check for anything that feels too private even if it is not technically a secret

## Required separate review pass

Before pushing, run a separate agent whose only job is to review the repo for:

- secrets
- private infrastructure references
- personal identifiers
- machine-specific leakage

Do not skip this just because the repo "looks fine." Public template repos are exactly where copy-paste mistakes become permanent.
