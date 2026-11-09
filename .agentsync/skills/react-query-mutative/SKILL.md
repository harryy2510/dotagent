---
name: react-query-mutative
description: "Use when fetching or mutating server data in React with TanStack Query v5: queryOptions and mutationOptions factories, query key factories (REST-shaped, scoped by user or organization ID), QueryClient defaults, invalidation versus refetch, optimistic updates with the built-in mutation state (variables, useMutationState) and cache edits with mutative only when needed, concurrent mutations, prefetching in route loaders, and error handling."
---

# Server state: TanStack Query v5 (+ mutative for optimistic cache edits)

TanStack Query owns everything that comes from the server. Never mirror server data into React
state, context or a client store.

## The domain module

One folder per domain, three files, no wrapper hooks:

| File          | Contents                                                                    |
| ------------- | --------------------------------------------------------------------------- |
| `schemas.ts`  | Zod schemas; types derived with `z.infer`                                   |
| `requests.ts` | The calls (server functions or the app's ofetch client), typed from schemas |
| `queries.ts`  | Key factory, `queryOptions` and `mutationOptions`                           |

```ts
// src/api/contacts/queries.ts
import { mutationOptions, queryOptions } from '@tanstack/react-query'
import { createContact, getContact, listContacts } from './requests'
import type { ContactFilters } from './schemas'

// Mirrors the REST path /users/:userId/contacts and /users/:userId/contacts/:id
export const contactKeys = {
	all: (userId: string) => ['users', userId, 'contacts'] as const,
	lists: (userId: string) => [...contactKeys.all(userId), 'list'] as const,
	list: (userId: string, filters: ContactFilters) => [...contactKeys.lists(userId), filters] as const,
	details: (userId: string) => [...contactKeys.all(userId), 'detail'] as const,
	detail: (userId: string, id: string) => [...contactKeys.details(userId), id] as const
}

export const contactListQuery = (userId: string, filters: ContactFilters) =>
	queryOptions({ queryKey: contactKeys.list(userId, filters), queryFn: () => listContacts(filters) })

export const contactQuery = (userId: string, id: string) =>
	queryOptions({ queryKey: contactKeys.detail(userId, id), queryFn: () => getContact(id) })

export const createContactMutation = (userId: string) =>
	mutationOptions({ mutationKey: [...contactKeys.all(userId), 'create'], mutationFn: createContact })
```

Components use them directly; `userId` comes from the session the route guard put in context:

```tsx
const { session } = Route.useRouteContext()
const { data } = useSuspenseQuery(contactQuery(session.userId, id))
```

- `queryOptions`/`mutationOptions` give one typed definition reused by components, loaders
  (`ensureQueryData`) and prefetching. A `useContacts()` hook that only calls `useQuery` is a
  wrapper (`lean`): do not write it. Write a hook only when it adds logic.
- Types flow from the request function's return type; never annotate `useQuery<Contact[]>` by hand.

## Query keys

One key factory per domain, in the shape of
[effective query keys](https://tkdodo.eu/blog/effective-react-query-keys#query-key-factory):
`all`, `lists`, `list(filters)`, `details`, `detail(id)`, each built from the level above.

- **Shaped like the REST path.** Owner, resource, then `list` with its filters or `detail` with
  its ID: `/users/:userId/contacts/:id` is `['users', userId, 'contacts', 'detail', id]`. Nested
  resources continue the path: `['users', userId, 'contacts', 'detail', id, 'notes', 'list', filters]`.
- **Scoped by owner, always.** Data that belongs to a user starts with `['users', userId]`; data
  that belongs to an organization starts with `['organizations', organizationId]`. Never a bare
  `['contacts']` for owned data: a second account in the same tab, an organization switch or a
  persisted cache would show someone else's rows.
- **Every input in the key.** Filters, sort, page cursor and IDs; the key is the cache identity.
- **Invalidate by level.** `contactKeys.lists(userId)` after a create, `contactKeys.detail(userId, id)`
  after an edit, `contactKeys.all(userId)` when unsure. Never build keys as strings or inline
  arrays outside the factory.
- **Sign-out clears the cache:** `queryClient.clear()`.

## QueryClient

One client per request on the server (SSR) and one per app in the browser; never a module-level
singleton shared across requests.

Pick freshness deliberately and write it down in the provider file:

- **Default (most apps):** keep TanStack's defaults and set `staleTime` per query family (for
  example 30 s for lists, `Infinity` for reference data). Refetch on focus stays on.
- **Manual freshness (dashboards where every write goes through the app):** `staleTime: Infinity`,
  `refetchOnWindowFocus: false`, `retry: false` for mutations, and every mutation invalidates
  what it changed. Only choose this when no one else writes the data.

Errors:

- Global `QueryCache.onError` and `MutationCache.onError` show a toast with the API's message for
  unexpected errors; expected errors (validation, conflict) are handled where they happen and
  marked with `meta: { silent: true }` so the global handler skips them.
- Never show raw error objects or stack traces.

## After a mutation

- `invalidateQueries({ queryKey })`: marks stale and refetches active queries. The default.
  **Return its promise** from `onSettled` so the mutation stays pending until fresh data arrives
  (no flicker between the optimistic and the real row).
- `setQueryData`: when the server returns the updated record, write it into the detail query to
  skip a round trip, then invalidate lists.
- `refetchQueries`: refetches now even if nothing is mounted; for a redirect whose next screen
  must already be fresh.
- With route loaders (TanStack Router), also `router.invalidate()` when loader data depends on the
  changed data.

## Optimistic updates

Every action that changes what the user sees shows the change at once. Use the mutation's own
state; it needs no snapshot and no rollback, because nothing is written to the cache:

**Same component:** render `variables` while pending.

```tsx
const create = useMutation({
	...createContactMutation(userId),
	onSettled: () => queryClient.invalidateQueries({ queryKey: contactKeys.lists(userId) })
})

{create.isPending && <ContactRow contact={create.variables} pending />}
{create.isError && <ContactRow contact={create.variables} failed onRetry={() => create.mutate(create.variables)} />}
```

**Another component (list in one place, form in another):** read pending mutations by key.

```tsx
const pending = useMutationState({
	filters: { mutationKey: [...contactKeys.all(userId), 'create'], status: 'pending' },
	// TanStack types variables as unknown here; this is the one allowed cast
	select: (mutation) => mutation.state.variables as CreateContactInput
})
```

On error the pending row disappears by itself (or shows a retry), and the global
`MutationCache.onError` toast says why. That is the whole pattern: one `onSettled` returning the
invalidation.

**Cache edit (rare):** only when the change must appear inside data the UI cannot overlay, such as
a reorder, a toggle inside a long cached list shown on several screens, or counters. Then `onMutate`
cancels, snapshots and edits with mutative, `onError` restores, `onSettled` returns the
invalidation:

```ts
import { create } from 'mutative'

useMutation({
	...toggleContactMutation(userId),
	onMutate: async ({ id, starred }) => {
		const key = contactKeys.detail(userId, id)
		await queryClient.cancelQueries({ queryKey: key })
		const previous = queryClient.getQueryData(key)
		queryClient.setQueryData(key, (old) => old && create(old, (draft) => { draft.starred = starred }))
		return { previous }
	},
	onError: (_error, { id }, context) => queryClient.setQueryData(contactKeys.detail(userId, id), context?.previous),
	onSettled: (_data, _error, { id }) => queryClient.invalidateQueries({ queryKey: contactKeys.detail(userId, id) })
})
```

- `getQueryData` is typed from the factory key; no casts.
- mutative is used only for immutable edits of cached data; never for app state.
- No optimistic update for actions whose result the user must not see before it is real:
  payments, deletions that need confirmation, permission changes, anything irreversible.

## Rapid successive mutations (editors, builders)

- Share one `mutationKey` across related mutations.
- Only invalidate when the last pending one settles:
  `if (queryClient.isMutating({ mutationKey }) === 1) invalidate()`.
- Never let an older response overwrite a newer optimistic value: skip `setQueryData` from a
  response that is not the latest.

## Loading data with routes

- Route loaders call `queryClient.ensureQueryData(contactQuery(context.session.userId, id))`; components read with
  `useSuspenseQuery(contactQuery(userId, id))`. Never `useLoaderData` for query data.
- Prefetch on hover or intent with `queryClient.prefetchQuery(...)`.

## Never

- Server data in `useState`, context or zustand.
- `useEffect` + `fetch` for data.
- Hand-written response types, keys built as strings or inline arrays, keys for owned data
  without the user or organization ID.
- Snapshot-and-rollback optimistic code where `variables` or `useMutationState` would do.
- Wrapper hooks that only forward to `useQuery`/`useMutation`.
- Swallowing errors to keep the UI green.
