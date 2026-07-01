// ---------------------------------------------------------------------------
// Core domain types
// ---------------------------------------------------------------------------

export type FieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'amount'
  | 'select'
  | 'multiselect'
  | 'boolean';

// Operators grouped by field type
export type TextOperator = 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'notContains';
export type NumberOperator = 'equals' | 'gt' | 'lt' | 'gte' | 'lte';
export type DateOperator = 'between';
export type AmountOperator = 'between';
export type SelectOperator = 'is' | 'isNot';
export type MultiSelectOperator = 'in' | 'notIn';
export type BooleanOperator = 'is';

export type FilterOperator =
  | TextOperator
  | NumberOperator
  | DateOperator
  | AmountOperator
  | SelectOperator
  | MultiSelectOperator
  | BooleanOperator;

// A single filter condition the user has configured
export interface FilterCondition {
  id: string;
  fieldKey: string;        // e.g. "salary", "address.city"
  operator: FilterOperator;
  value: FilterValue;
}

// Union of all possible value shapes
export type FilterValue =
  | string
  | number
  | boolean
  | string[]             // multi-select
  | { min: string; max: string }; // date range or amount range

// ---------------------------------------------------------------------------
// Field definition – passed as config, drives the entire filter UI
// ---------------------------------------------------------------------------

export interface FilterFieldOption {
  label: string;
  value: string;
}

export interface FilterField {
  key: string;           // dot-notation supported, e.g. "address.city"
  label: string;
  type: FieldType;
  options?: FilterFieldOption[]; // for select / multiselect
}

// ---------------------------------------------------------------------------
// Employee data model (Table 1)
// ---------------------------------------------------------------------------

export interface Address {
  city: string;
  state: string;
  country: string;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;       // ISO date string "YYYY-MM-DD"
  isActive: boolean;
  skills: string[];
  address: Address;
  projects: number;
  lastReview: string;     // ISO date string
  performanceRating: number;
}

// ---------------------------------------------------------------------------
// Transaction data model (Table 2)
// ---------------------------------------------------------------------------

export interface Transaction {
  id: number;
  transactionId: string;  // e.g. "TXN-0001"
  customerName: string;
  amount: number;
  currency: string;
  paymentMethod: 'Card' | 'Bank' | 'UPI';
  status: 'Success' | 'Failed' | 'Pending';
  isRefunded: boolean;
  date: string;           // ISO date string
  category: string;
  tags: string[];
}
