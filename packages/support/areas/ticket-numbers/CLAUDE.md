# `@areas/ticket-numbers`

The agency's ticket numbers as a **server-paged, server-filtered table with CSV export**. Read-only. This is the
area to copy when the data set is too large to fetch in one go — the other list areas all pull everything and let
the table sort it client-side.

Registered at `/ticket-numbers` (icon `123`). No child routes: there is no per-ticket-number page.

## Files

| Path | Contents |
| --- | --- |
| [src/module.ts](src/module.ts) | `TicketNumberModule`. Registers `TicketNumberService` and the area. |
| [src/services/ticket-number.ts](src/services/ticket-number.ts) | `ITicketNumberService.getTicketNumbers(options)` → `{ data, totalRecords }`. Throws on a failed response rather than returning an envelope. |
| [src/models/ticket-number.ts](src/models/ticket-number.ts) | `TicketNumberModel` — number/prefix/suffix, number and source type, agency, created/updated audit fields. |
| [src/components/ticket-numbers.tsx](src/components/ticket-numbers.tsx) | The page: the async table, the filter bar, and the export button. |
| [src/components/ticket-number-list/ticket-number-list-table.tsx](src/components/ticket-number-list/ticket-number-list-table.tsx) | The column definitions (`ticketNumberColumns`) and the `CTable` wrapper. |
| [src/components/ticket-number-list/ticket-number-list-table-filter.tsx](src/components/ticket-number-list/ticket-number-list-table-filter.tsx) | The filter bar, composing an `IFilterComposition`. |
| [src/components/ticket-number/ticket-number-details.tsx](src/components/ticket-number/ticket-number-details.tsx) | A read-only detail card. Not currently routed to. |

## Paging and filtering

The page uses `useAsyncDataTable` rather than `useDataTable`, so the **server** owns paging:

```ts
const table = useAsyncDataTable<ITicketNumber>({
    columns: ticketNumberColumns,
    pageSize,                                    // 25
    getKey: ticketNumber => ticketNumber.id,
    fetchPage: (page, size) => ticketNumberService.getTicketNumbers({ pageNumber: page, pageSize: size, filter: filterRef.current })
});
```

The active filter lives in a **`useRef`, not state** — `fetchPage` is captured by the table and must read the
current filter at call time, and changing the filter should not re-render the table by itself. Submitting the
filter bar sets the ref and then explicitly reloads: `table.page === 1 ? table.reloadPage() : table.loadPage(1)`,
because loading page 1 while already on it would be a no-op.

The filter itself is an ethos `IFilterComposition` — a nested `{ logic, filters }` tree. The bar builds a flat
`and` group of `contains`/`=` clauses and passes `undefined` when nothing is set, which the api reads as unfiltered.

## The columns are shared with the export

`ticketNumberColumns` is defined once in the table file and exported. The page maps it into `ICsvColumn` for
`@common/csv`, so **a column added to the table appears in the export automatically** and the two cannot drift. The
export ignores the table's own paging and re-fetches at `exportPageSize` (1000) until it has `totalRecords` rows,
carrying the current filter, then hands the joined rows to `downloadCsv` as
`ticket-numbers-<yyyy-mm-dd>.csv`. Progress is reported by row count on the button, and a failure raises a toast.

## Gotchas

- `formatDate` is duplicated in the table and the details component; `@areas/reports` has its own date utils that
  neither uses.
- `TicketNumberDetails` takes an `onClose` callback rather than navigating, so it is ready to be dropped into a
  modal or a panel — but nothing renders it today.
- The filter's type/source selects are raw `<select className="form-select">` elements, not `C*` components.
- `TicketNumberModel` is not used by the table (which binds straight to the api's `ITicketNumber`); it exists for
  the details view.
