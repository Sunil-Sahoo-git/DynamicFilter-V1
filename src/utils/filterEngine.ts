import type { FilterCondition } from '../types/filter';

// ---------------------------------------------------------------------------
// Utility: resolve dot-notation field keys on any object
// e.g. getNestedValue({ address: { city: "SF" } }, "address.city") => "SF"
// ---------------------------------------------------------------------------
function getNestedValue(obj: Record<string, unknown>, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, part) => {
    if (acc !== null && typeof acc === 'object') {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

// ---------------------------------------------------------------------------
// Single-condition evaluation
// ---------------------------------------------------------------------------
function evaluateCondition(
  record: Record<string, unknown>,
  condition: FilterCondition
): boolean {
  const raw = getNestedValue(record, condition.fieldKey);
  const { operator, value } = condition;

  // --- Text ---
  if (
    operator === 'equals' ||
    operator === 'contains' ||
    operator === 'startsWith' ||
    operator === 'endsWith' ||
    operator === 'notContains'
  ) {
    if (raw === null || raw === undefined) return false;
    const haystack = String(raw).toLowerCase();
    const needle = String(value).toLowerCase();
    if (operator === 'equals')      return haystack === needle;
    if (operator === 'contains')    return haystack.includes(needle);
    if (operator === 'startsWith')  return haystack.startsWith(needle);
    if (operator === 'endsWith')    return haystack.endsWith(needle);
    if (operator === 'notContains') return !haystack.includes(needle);
  }

  // --- Number ---
  if (operator === 'gt' || operator === 'lt' || operator === 'gte' || operator === 'lte') {
    const num = Number(raw);
    const target = Number(value);
    if (isNaN(num) || isNaN(target)) return false;
    if (operator === 'gt')  return num > target;
    if (operator === 'lt')  return num < target;
    if (operator === 'gte') return num >= target;
    if (operator === 'lte') return num <= target;
  }

  // --- Number equals (shared with text equals above, handled separately for numbers) ---
  // already handled above via the string path — works because "95000" == "95000"

  // --- Date / Amount Between ---
  if (operator === 'between') {
    const range = value as { min: string; max: string };
    if (!range.min && !range.max) return true; // nothing set → no filter

    // Date between
    if (typeof raw === 'string' && /\d{4}-\d{2}-\d{2}/.test(raw)) {
      const recordDate = new Date(raw).getTime();
      const minDate = range.min ? new Date(range.min).getTime() : -Infinity;
      const maxDate = range.max ? new Date(range.max).getTime() : Infinity;
      return recordDate >= minDate && recordDate <= maxDate;
    }

    // Amount between
    const num = Number(raw);
    const min = range.min !== '' ? Number(range.min) : -Infinity;
    const max = range.max !== '' ? Number(range.max) : Infinity;
    if (isNaN(num)) return false;
    return num >= min && num <= max;
  }

  // --- Select (is / isNot) ---
  if (operator === 'is' && !Array.isArray(raw)) {
    // Boolean: value is "true" | "false"
    if (typeof raw === 'boolean') {
      return raw === (value === true || value === 'true');
    }
    return String(raw).toLowerCase() === String(value).toLowerCase();
  }
  if (operator === 'isNot') {
    return String(raw).toLowerCase() !== String(value).toLowerCase();
  }

  // --- Multi-select (in / notIn) ---
  if (operator === 'in' || operator === 'notIn') {
    const selected = value as string[];
    if (!selected || selected.length === 0) return true; // nothing selected → no filter
    if (!Array.isArray(raw)) return operator === 'notIn';
    const recordArr = raw as string[];
    const hasMatch = selected.some((s) =>
      recordArr.some((r) => r.toLowerCase() === s.toLowerCase())
    );
    return operator === 'in' ? hasMatch : !hasMatch;
  }

  return true;
}

// ---------------------------------------------------------------------------
// Main filter function
// AND across different fields, OR within same field (multiple conditions on
// same field are ORed together).
// ---------------------------------------------------------------------------
export function applyFilters<T extends Record<string, unknown>>(
  data: T[],
  conditions: FilterCondition[]
): T[] {
  const activeConditions = conditions.filter((c) => isConditionFilled(c));
  if (activeConditions.length === 0) return data;

  // Group conditions by fieldKey
  const grouped = new Map<string, FilterCondition[]>();
  for (const cond of activeConditions) {
    const group = grouped.get(cond.fieldKey) ?? [];
    group.push(cond);
    grouped.set(cond.fieldKey, group);
  }

  return data.filter((record) => {
    // AND across groups
    for (const [, group] of grouped) {
      // OR within same field
      const fieldMatch = group.some((cond) =>
        evaluateCondition(record as Record<string, unknown>, cond)
      );
      if (!fieldMatch) return false;
    }
    return true;
  });
}

// ---------------------------------------------------------------------------
// Check whether a condition has enough data to filter on
// ---------------------------------------------------------------------------
export function isConditionFilled(condition: FilterCondition): boolean {
  const { value, operator } = condition;
  if (value === undefined || value === null) return false;
  if (operator === 'between') {
    const range = value as { min: string; max: string };
    return Boolean(range.min || range.max);
  }
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'boolean') return true;
  return String(value).trim() !== '';
}
