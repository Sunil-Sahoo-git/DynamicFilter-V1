import type { FilterField } from '../types/filter';

// ---------------------------------------------------------------------------
// Employee table field definitions
// This config drives both the filter UI and the filtering engine.
// Swap this out to reuse the FilterBuilder with any other table.
// ---------------------------------------------------------------------------

export const EMPLOYEE_FILTER_FIELDS: FilterField[] = [
  { key: 'name',              label: 'Name',               type: 'text' },
  { key: 'email',             label: 'Email',              type: 'text' },
  { key: 'department',        label: 'Department',         type: 'select',
    options: [
      { label: 'Engineering', value: 'Engineering' },
      { label: 'Marketing',   value: 'Marketing' },
      { label: 'HR',          value: 'HR' },
      { label: 'Finance',     value: 'Finance' },
      { label: 'Sales',       value: 'Sales' },
      { label: 'Design',      value: 'Design' },
    ],
  },
  { key: 'role',              label: 'Role',               type: 'text' },
  { key: 'salary',            label: 'Salary',             type: 'amount' },
  { key: 'joinDate',          label: 'Join Date',          type: 'date' },
  { key: 'isActive',          label: 'Active',             type: 'boolean' },
  { key: 'skills',            label: 'Skills',             type: 'multiselect',
    options: [
      { label: 'React',         value: 'React' },
      { label: 'TypeScript',    value: 'TypeScript' },
      { label: 'Node.js',       value: 'Node.js' },
      { label: 'AWS',           value: 'AWS' },
      { label: 'Python',        value: 'Python' },
      { label: 'SQL',           value: 'SQL' },
      { label: 'Docker',        value: 'Docker' },
      { label: 'Kubernetes',    value: 'Kubernetes' },
      { label: 'Figma',         value: 'Figma' },
      { label: 'GraphQL',       value: 'GraphQL' },
    ],
  },
  { key: 'address.city',      label: 'City',               type: 'text' },
  { key: 'address.state',     label: 'State',              type: 'text' },
  { key: 'projects',          label: 'Projects',           type: 'number' },
  { key: 'performanceRating', label: 'Performance Rating', type: 'number' },
];

// ---------------------------------------------------------------------------
// Transaction table field definitions (Table 2)
// ---------------------------------------------------------------------------

export const TRANSACTION_FILTER_FIELDS: FilterField[] = [
  { key: 'transactionId',  label: 'Transaction ID',  type: 'text' },
  { key: 'customerName',   label: 'Customer',         type: 'text' },
  { key: 'amount',         label: 'Amount',           type: 'amount' },
  { key: 'currency',       label: 'Currency',         type: 'select',
    options: [
      { label: 'USD', value: 'USD' },
      { label: 'EUR', value: 'EUR' },
    ],
  },
  { key: 'paymentMethod',  label: 'Payment Method',   type: 'select',
    options: [
      { label: 'Card', value: 'Card' },
      { label: 'Bank', value: 'Bank' },
      { label: 'UPI',  value: 'UPI'  },
    ],
  },
  { key: 'status',         label: 'Status',           type: 'select',
    options: [
      { label: 'Success', value: 'Success' },
      { label: 'Failed',  value: 'Failed'  },
      { label: 'Pending', value: 'Pending' },
    ],
  },
  { key: 'isRefunded',     label: 'Refunded',         type: 'boolean' },
  { key: 'date',           label: 'Date',             type: 'date' },
  { key: 'category',       label: 'Category',         type: 'select',
    options: [
      { label: 'Electronics',   value: 'Electronics'   },
      { label: 'Travel',        value: 'Travel'        },
      { label: 'Food',          value: 'Food'          },
      { label: 'Healthcare',    value: 'Healthcare'    },
      { label: 'Education',     value: 'Education'     },
      { label: 'Retail',        value: 'Retail'        },
      { label: 'Utilities',     value: 'Utilities'     },
      { label: 'Entertainment', value: 'Entertainment' },
    ],
  },
  { key: 'tags',           label: 'Tags',             type: 'multiselect',
    options: [
      { label: 'Online',        value: 'online'        },
      { label: 'Offline',       value: 'offline'       },
      { label: 'Recurring',     value: 'recurring'     },
      { label: 'One-time',      value: 'one-time'      },
      { label: 'International', value: 'international' },
      { label: 'Domestic',      value: 'domestic'      },
      { label: 'Corporate',     value: 'corporate'     },
      { label: 'Personal',      value: 'personal'      },
    ],
  },
];

// Operators available per field type
export const OPERATORS_BY_TYPE = {
  text: [
    { label: 'Equals',           value: 'equals' },
    { label: 'Contains',         value: 'contains' },
    { label: 'Starts With',      value: 'startsWith' },
    { label: 'Ends With',        value: 'endsWith' },
    { label: 'Does Not Contain', value: 'notContains' },
  ],
  number: [
    { label: 'Equals',               value: 'equals' },
    { label: 'Greater Than',         value: 'gt' },
    { label: 'Less Than',            value: 'lt' },
    { label: 'Greater Than or Equal',value: 'gte' },
    { label: 'Less Than or Equal',   value: 'lte' },
  ],
  date:        [{ label: 'Between', value: 'between' }],
  amount:      [{ label: 'Between', value: 'between' }],
  select:      [{ label: 'Is', value: 'is' }, { label: 'Is Not', value: 'isNot' }],
  multiselect: [{ label: 'In', value: 'in' }, { label: 'Not In', value: 'notIn' }],
  boolean:     [{ label: 'Is', value: 'is' }],
} as const;

// Default operator for each type
export const DEFAULT_OPERATOR_BY_TYPE: Record<string, string> = {
  text:        'contains',
  number:      'equals',
  date:        'between',
  amount:      'between',
  select:      'is',
  multiselect: 'in',
  boolean:     'is',
};
