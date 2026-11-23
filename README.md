# create-b2bkit

```bash
npx create-b2bkit my-app
```

Creates a new [B2BKit](https://b2bkit.dev) project. B2BKit is in private beta, so for now the CLI points you to the waitlist.

When the beta opens, the CLI will:

1. Ask for your license key (`B2BKIT_LICENSE_KEY`, format `B2BK-XXXX-XXXX-XXXX`).
2. Let you pick modules (billing, admin, mobile, …).
3. Create the monorepo and install dependencies.

Inside a project, `pnpm b2bkit add <module>` and `pnpm b2bkit update` will come from `@b2bkitdev/cli`.
