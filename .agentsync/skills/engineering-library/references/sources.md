# Where facts come from

Agents never connect to a database or a cloud account. When a source needs access, print the command, let
the user run it, and read the file they give you.

## Tables

| The product uses        | Source                                                                           |
| ----------------------- | -------------------------------------------------------------------------------- |
| Drizzle                 | `fromDrizzle(schema, places)` on the schema module. No connection                |
| Supabase or plain SQL   | The generated types or the migrations, checked against the query below           |
| Another ORM             | Its schema file, turned into a `DataModel` by a small script like `from-drizzle` |

Drizzle shows what the code says. The catalog shows what the database has. If they differ, that is
drift worth reporting.

The user runs this read-only query. It returns names and types, never rows:

```sql
select c.relname as table_name, a.attname as column_name,
  format_type(a.atttypid, a.atttypmod) as type, a.attnotnull as required,
  exists (
    select 1 from pg_index i
    where i.indrelid = c.oid and i.indisprimary and a.attnum = any(i.indkey)
  ) as primary_key
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
join pg_attribute a on a.attrelid = c.oid
where n.nspname = 'public' and c.relkind in ('r', 'p') and a.attnum > 0 and not a.attisdropped
order by c.relname, a.attnum;
```

Read foreign keys from the migrations, or ask for them from `pg_constraint`.

Even table and column names can reveal plans or health data. Check who can open the library.

## Cloud resources

| Tool                  | The user runs                    | Safe to commit                                      |
| --------------------- | -------------------------------- | --------------------------------------------------- |
| Terraform or OpenTofu | `terraform state list`           | Yes, after checking that keys hold no personal data |
| Pulumi                | `pulumi stack --show-urns`       | Resource names only; remove the outputs section     |
| Workers               | Nothing: read `wrangler.jsonc`   | Bindings are already in the repository              |

Never commit `terraform show`, `*.tfstate`, a saved plan or `pulumi stack export`. They hold secrets, and
marking a value sensitive hides it on screen but not in those files.

## Systems

Look for each of these, and note the file that proves it:

- Deployable units: `wrangler.jsonc`, Dockerfiles, workflow files, serverless and infrastructure code.
- Calls out: base URLs, SDK clients, bindings, webhook senders.
- Calls in: routes, webhook receivers, queue consumers, schedules.
- Stores: connection setup, buckets, caches, search indexes.
- Vendors: the processor register, if `compliance` keeps one.
