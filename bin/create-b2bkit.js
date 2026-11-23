#!/usr/bin/env node
// Placeholder until the private beta: explains what B2BKit is and where to get access.
// The real CLI will clone the kit using B2BKIT_LICENSE_KEY and let you pick modules.

const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith("-"));

if (args.includes("--version") || args.includes("-v")) {
  console.log("0.0.1");
  process.exit(0);
}

console.log(`
  B2BKit: B2B SaaS on Web, iOS & Android from one monorepo.

  ${name ? `You asked to create "${name}". ` : ""}B2BKit is in private beta, so this CLI
  can't download the kit yet.

  Join the waitlist to get access and the early-bird price:
    https://b2bkit.dev

  Roadmap and updates:
    https://github.com/b2bkit/b2bkit-community
`);
