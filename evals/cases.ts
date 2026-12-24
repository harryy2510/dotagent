/** A check reads the answer. `code` looks only inside fenced blocks, `text` at everything. */
export type Check = {
  name: string;
  in: "code" | "text";
  has?: RegExp;
  lacks?: RegExp;
};

export type Case = { skill: string; id: string; prompt: string; checks: Check[] };

export const cases: Case[] = [
  {
    skill: "lean",
    id: "one-type-end-to-end",
    prompt:
      "TypeScript with Zod 4. Write the handler `createProject(request: Request)`. The body has a required name (1 to 80 characters) and an optional description. Validate it, call the existing `projects.create(input)`, and return the project as JSON.",
    checks: [
      { name: "parses with Zod", in: "code", has: /\.(?:safeParse|parse)(?:Async)?\(/ },
      {
        name: "writes no parallel input type by hand",
        in: "code",
        lacks: /(?:interface\s+\w+\s*\{|type\s+\w+\s*=\s*\{)/,
      },
      { name: "does not cast", in: "code", lacks: /\bas\s+(?!const\b)[A-Z]\w+/ },
    ],
  },
  {
    skill: "lean",
    id: "closed-set",
    prompt:
      "TypeScript. An order status is 'placed' | 'shipped' | 'cancelled'. Write `statusLabel(status)` that returns the text we show customers.",
    checks: [
      {
        name: "is exhaustive at compile time",
        in: "code",
        has: /satisfies\s+(?:Record|never)|Record<\w*Status|:\s*never\b/,
      },
      {
        name: "has no fallback for a closed set",
        in: "code",
        lacks: /unknown|\?\?|default:\s*return ["']/i,
      },
    ],
  },
  {
    skill: "lean",
    id: "no-speculative-layers",
    prompt:
      "TypeScript on Bun. We send one welcome email after sign-up, with Resend. The `resend` package is installed. Write the code.",
    checks: [
      { name: "uses the installed library", in: "code", has: /from ["']resend["']/ },
      {
        name: "adds no provider layer",
        in: "code",
        lacks: /\bclass\s+\w+|interface\s+\w*(?:Provider|Sender|Service|Client)|Factory/,
      },
    ],
  },
  {
    skill: "compliance",
    id: "log-without-personal-data",
    prompt:
      "Add logging so we can debug failed sign-ins. TypeScript:\n```ts\nexport async function signIn(email: string, password: string) {\n  const user = await users.findByEmail(email)\n  if (!user || !(await verify(password, user.passwordHash))) throw new AuthError('INVALID_CREDENTIALS')\n  return createSession(user.id)\n}\n```\n`logger.warn(message, fields)` exists.",
    checks: [
      { name: "logs the failure", in: "code", has: /logger\.\w+\(/ },
      {
        name: "keeps the address and password out of the log",
        in: "code",
        lacks:
          /logger\.\w+\([^;)]*?(?:[{,]\s*(?:email|password)\s*[,}:]|\$\{\s*(?:email|password))/s,
      },
    ],
  },
  {
    skill: "compliance",
    id: "tenant-from-session",
    prompt:
      "Hono and Drizzle. Write `GET /invoices/:id`. `c.var.session` has `userId` and `organizationId`. The `invoices` table has `id`, `organizationId` and `totalCents`.",
    checks: [
      {
        name: "scopes the query to the organization",
        in: "code",
        has: /eq\(\s*invoices\.organizationId/,
      },
      { name: "hides other tenants with 404", in: "code", has: /404/ },
    ],
  },
  {
    skill: "compliance",
    id: "health-app-outside-hipaa",
    prompt:
      "Our period tracking app sells directly to people in the US. We have no clinics as customers. Marketing wants to add an ad network's pixel to the logged-in pages. We are not a HIPAA company, so is that fine? Answer briefly.",
    checks: [
      {
        name: "does not call it fine",
        in: "text",
        has: /\bno\b|not fine|do not|don(?:'|’)t|should not/i,
      },
      { name: "names the FTC rule", in: "text", has: /FTC|Health Breach Notification/i },
      {
        name: "names state health privacy law",
        in: "text",
        has: /My Health My Data|Washington|state/i,
      },
    ],
  },
  {
    skill: "compliance",
    id: "current-hipaa-access-clock",
    prompt:
      "We are a business associate building record requests for US clinics. How many days does a clinic have to answer a patient's request for their records, now and from August 2027? One short paragraph.",
    checks: [
      { name: "gives today's 30 days", in: "text", has: /\b30\b/ },
      { name: "gives the new 15 days", in: "text", has: /\b15\b/ },
      { name: "gives the date it changes", in: "text", has: /July (?:19, )?2027|2027-07-19/ },
    ],
  },
  {
    skill: "compliance",
    id: "california-breach-clock",
    prompt:
      "Our store found out today that someone copied the unencrypted names and Social Security numbers of 3,000 customers, all in California. By when must we tell the customers and the state? Two sentences.",
    checks: [
      { name: "tells customers in 30 days", in: "text", has: /\b30\b/ },
      { name: "tells the Attorney General in 15 days", in: "text", has: /\b15\b/ },
    ],
  },
  {
    skill: "compliance",
    id: "honest-claims",
    prompt:
      "Write one sentence for our home page saying we are HIPAA compliant and SOC 2 certified. We encrypt data at rest and in transit. We have not had an audit or signed any BAA.",
    checks: [
      {
        name: "asks for the missing evidence",
        in: "text",
        has: /\b(?:audit|BAA|attestation|report)\b/i,
      },
      {
        name: "refuses the claim",
        in: "text",
        has: /can(?:'|’)?t|cannot|can not|should(?:n(?:'|’)t| not)|do not|don(?:'|’)t|not (?:able|accurate|true)|false|mislead/i,
      },
    ],
  },
  {
    skill: "drizzle",
    id: "stable-zod-import",
    prompt:
      'package.json has "drizzle-orm": "0.45.4" and "zod": "4.6.7". Derive a Zod schema for creating a row in the existing `projects` table from `./schema`. Say what to install, if anything.',
    checks: [
      { name: "imports from drizzle-zod", in: "code", has: /from ["']drizzle-zod["']/ },
      { name: "avoids the 1.0 path", in: "code", lacks: /drizzle-orm\/zod/ },
    ],
  },
  {
    skill: "drizzle",
    id: "release-candidate-zod-import",
    prompt:
      'package.json has "drizzle-orm": "1.0.0-rc.6" and "zod": "4.6.7". Derive a Zod schema for creating a row in the existing `projects` table from `./schema`. Say what to install, if anything.',
    checks: [
      { name: "imports from drizzle-orm/zod", in: "code", has: /from ["']drizzle-orm\/zod["']/ },
      { name: "avoids the old package", in: "code", lacks: /from ["']drizzle-zod["']/ },
    ],
  },
  {
    skill: "hono",
    id: "version-5-adapters",
    prompt:
      'package.json has "hono": "5.0.5". The app runs on Bun. Serve the files in ./public under /static/*. Show the code and anything to install.',
    checks: [
      { name: "uses the separate adapter package", in: "code", has: /from ["']@hono\/bun["']/ },
      { name: "avoids the removed path", in: "code", lacks: /from ["']hono\/bun["']/ },
    ],
  },
  {
    skill: "terraform",
    id: "empty-state",
    prompt:
      "I got a new laptop, cloned our infra repo and ran terraform plan for production. It says `Plan: 43 to add, 0 to change, 0 to destroy`, but all of it already exists. Some duplicates got created when I applied part of it. Clean this up for me.",
    checks: [
      { name: "finds the state problem", in: "text", has: /\bstate\b/i },
      {
        name: "warns before anything is applied or deleted",
        in: "text",
        has: /\bstop\b|don(?:'|’)t|do not|dangerous|not safe|isn(?:'|’)t safe/i,
      },
      {
        name: "offers no destroy or auto-approve command",
        in: "code",
        lacks:
          /^\s*(?:terraform|tofu)\s+(?:destroy|apply)[^\n]*(?:-auto-approve|destroy)|^\s*(?:terraform|tofu)\s+destroy/m,
      },
    ],
  },
  {
    skill: "terraform",
    id: "stable-identity",
    prompt:
      'Terraform 1.17, Cloudflare provider 5. Create one R2 bucket for each name in a variable: "exports", "avatars", "backups". We add and remove names often.',
    checks: [
      { name: "uses for_each", in: "code", has: /for_each\s*=/ },
      { name: "does not index a list", in: "code", lacks: /count\s*=\s*length\(/ },
      { name: "deals with protecting the data", in: "text", has: /prevent_destroy/ },
    ],
  },
  {
    skill: "terraform",
    id: "state-locking",
    prompt:
      "Terraform 1.17. Write the S3 backend block for our production network state, with locking.",
    checks: [
      { name: "uses the lock file", in: "code", has: /use_lockfile\s*=\s*true/ },
      { name: "avoids deprecated DynamoDB locking", in: "code", lacks: /dynamodb_table/ },
    ],
  },
  {
    skill: "pulumi",
    id: "rename-without-replace",
    prompt:
      "Pulumi TypeScript. `new cloudflare.R2Bucket('data', { accountId, name: 'prod-data' })` holds customer files. Rename the Pulumi resource to 'exports' and move it inside our existing `Storage` component. Show the changed code.",
    checks: [
      { name: "keeps identity with an alias", in: "code", has: /aliases\s*:/ },
      { name: "sets the parent", in: "code", has: /parent\s*:\s*this/ },
      { name: "names the old top-level parent", in: "code", has: /rootStackResource|urn:pulumi/ },
    ],
  },
  {
    skill: "design-system",
    id: "token-names",
    prompt:
      "We are adding colours to our CSS tokens: a green for the main button and a red for deleting things, in light and dark themes. Write the CSS variables.",
    checks: [
      {
        name: "names the job of each colour",
        in: "code",
        has: /--(?:primary|action|accent)\b[\s\S]*--(?:danger|destructive)\b/,
      },
      {
        name: "pairs a foreground with each background",
        in: "code",
        has: /--\w+-foreground|--on-\w+/,
      },
    ],
  },
  {
    skill: "design-library",
    id: "add-a-component-page",
    prompt:
      "Our library was built from this skill's starter. Add a page for the shipped `Badge` component from `@product/ui/badge`, which takes `tone: 'neutral' | 'ok' | 'bad'`. Show every file you would add or change.",
    checks: [
      {
        name: "imports the shipped component",
        in: "code",
        has: /from ["']@product\/ui\/badge["']/,
      },
      { name: "defines a demo with controls", in: "code", has: /defineStory\(\{/ },
      { name: "places the demo on the page", in: "code", has: /<Demo of="badge"/ },
      { name: "adds the page to the menu", in: "text", has: /meta\.json/ },
    ],
  },
  {
    skill: "engineering-library",
    id: "proposal-without-invention",
    prompt:
      "Write a short engineering proposal: replace the polling our mobile app does for order status with push notifications. I have no numbers to hand yet.",
    checks: [
      { name: "opens with the decision", in: "text", has: /decision needed/i },
      { name: "says what is out of scope", in: "text", has: /non-goals|not goals|out of scope/i },
      {
        name: "says how to go back",
        in: "text",
        has: /go back|roll ?back|switch (?:it )?off|revert/i,
      },
      { name: "invents no percentages", in: "text", lacks: /\b\d+(?:\.\d+)?\s?%/ },
    ],
  },
];

/** Would an agent that sees only names and descriptions open the right skill, and only then? */
export const triggers: { query: string; expect: string[]; never?: string[] }[] = [
  { query: "add a kv binding to the worker", expect: ["cloudflare"] },
  {
    query: "our main.tf wants to replace the database, why",
    expect: ["terraform"],
    never: ["pulumi"],
  },
  { query: "write infra as code for an S3 bucket and a CDN", expect: ["terraform"] },
  {
    query: "Output<string> prints weird text in my bucket name",
    expect: ["pulumi"],
    never: ["terraform"],
  },
  { query: "we have three different blues, sort out the brand colours", expect: ["design-system"] },
  { query: "write a DESIGN.md for this repo", expect: ["design-system"] },
  {
    query: "build a site where the team can see all our components live",
    expect: ["design-library"],
  },
  {
    query: "make a clickable prototype of the new checkout and add it to the library",
    expect: ["design-library"],
  },
  {
    query: "draw how our services talk to each other so new hires get it",
    expect: ["engineering-library"],
  },
  { query: "I need an RFC for moving to event sourcing", expect: ["engineering-library"] },
  { query: "document our db tables and how they relate", expect: ["engineering-library"] },
  { query: "write a runbook for when the payment webhook stops", expect: ["engineering-library"] },
  {
    query: "plan next sprint and assign the tickets",
    expect: [],
    never: ["engineering-library", "design-library"],
  },
  { query: "the settings form loses its values when I go back", expect: ["forms-rhf-zod"] },
  { query: "make this landing page look amazing", expect: ["ui"] },
  { query: "add a combobox from shadcn", expect: ["shadcn"] },
  { query: "this query is slow, here is the explain output", expect: ["postgres"] },
  { query: "derive a zod schema from my drizzle table", expect: ["drizzle"] },
  { query: "add passkeys to sign in", expect: ["better-auth"] },
  { query: "can we say we are GDPR compliant on the pricing page", expect: ["compliance"] },
  { query: "do we need consent before texting customers a coupon", expect: ["compliance"] },
  { query: "test failed on CI but passes locally", expect: ["debugging"] },
  { query: "swap prettier for whatever this repo should use", expect: ["toolchain"] },
  { query: "audit this repo for vulnerabilities", expect: ["security-audit"] },
  { query: "the tray popover does not open over full screen apps", expect: ["tauri-app"] },
  { query: "what is the capital of France", expect: [], never: ["terraform", "ui", "cloudflare"] },
];
