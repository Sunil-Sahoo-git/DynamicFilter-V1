# Dynamic Filter Component System

A reusable, type-safe dynamic filter component system built with React 18 + TypeScript + Material UI. The filter component is configuration-driven — the same `FilterBuilder` works across any table schema without internal changes.

## Setup

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── types/
│   └── filter.ts              # All TypeScript interfaces (FilterField, FilterCondition, Employee, Transaction)
├── data/
│   ├── employees.ts           # 52 employee records (Table 1)
│   └── transactions.ts        # 52 transaction records (Table 2)
├── config/
│   └── filterFields.ts        # Field definitions + operator mappings for both tables
├── utils/
│   └── filterEngine.ts        # Pure client-side filtering logic (no React)
├── hooks/
│   └── useFilter.ts           # Filter state management hook
├── components/
│   ├── FilterBuilder/
│   │   ├── FilterBuilder.tsx  # Add/remove/clear filter conditions
│   │   ├── FilterRow.tsx      # Single condition row (field + operator + value)
│   │   └── FilterValueInput.tsx # Dynamic input based on field type
│   └── DataTable/
│       ├── DataTable.tsx          # Sortable employee table
│       ├── TransactionsTable.tsx  # Sortable transactions table
│       └── RecordCount.tsx        # Total vs filtered record count
└── App.tsx                    # Tab switcher between Table 1 and Table 2
```

## How the Configuration-Driven System Works

Filter definitions are passed as props — the `FilterBuilder` has zero knowledge of the data schema:

```tsx
// Table 1 — Employees
<FilterBuilder fields={EMPLOYEE_FILTER_FIELDS} ... />

// Table 2 — Transactions (same component, different config)
<FilterBuilder fields={TRANSACTION_FILTER_FIELDS} ... />
```

Each `FilterField` defines:
- `key` — dot-notation supported (e.g. `address.city`)
- `label` — display name
- `type` — drives which operators and input widget are rendered
- `options` — for select / multiselect fields

## Supported Field Types & Operators

| Type | Operators | Input |
|------|-----------|-------|
| `text` | Equals, Contains, Starts With, Ends With, Does Not Contain | Text field |
| `number` | Equals, GT, LT, GTE, LTE | Number field |
| `date` | Between | Date range (from / to) |
| `amount` | Between | Min / Max number inputs |
| `select` | Is, Is Not | Dropdown |
| `multiselect` | In, Not In | Multi-select with checkboxes |
| `boolean` | Is | Toggle switch |

## Filtering Logic

- **AND** across different fields
- **OR** within the same field (multiple conditions on same field)
- Case-insensitive text matching
- Dot-notation for nested objects (`address.city`)
- Array field filtering (skills, tags) with IN / NOT IN
- Date range and amount range comparisons
- Edge cases handled: null values, empty arrays, empty strings

## Data

**Table 1 — Employees** (`src/data/employees.ts`)

52 records with: `name`, `email`, `department`, `role`, `salary`, `joinDate`, `isActive`, `skills` (array), `address` (nested object), `projects`, `lastReview`, `performanceRating`

**Table 2 — Transactions** (`src/data/transactions.ts`)

52 records with: `transactionId`, `customerName`, `amount`, `currency`, `paymentMethod` (Card/Bank/UPI), `status`, `isRefunded`, `date`, `category`, `tags` (array)

## Tech Stack

- React 18 + TypeScript
- Vite
- Material UI v6
- Lucide React (icons)
- uuid (filter condition IDs)

## Adding a New Table

1. Define your data type in `src/types/filter.ts`
2. Add your data file in `src/data/`
3. Add a `FilterField[]` config in `src/config/filterFields.ts`
4. Pass the config to `FilterBuilder` and `useFilter` — done, no other changes needed
