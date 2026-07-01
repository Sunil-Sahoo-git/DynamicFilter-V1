import { useCallback, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { FilterCondition, FilterField, FilterValue } from '../types/filter';
import { DEFAULT_OPERATOR_BY_TYPE } from '../config/filterFields';
import { applyFilters } from '../utils/filterEngine';

// ---------------------------------------------------------------------------
// useFilter – owns all filter state, exposes stable callbacks
// ---------------------------------------------------------------------------
export function useFilter<T extends Record<string, unknown>>(
  data: T[],
  fields: FilterField[]
) {
  const [conditions, setConditions] = useState<FilterCondition[]>([]);

  const addCondition = useCallback(() => {
    const firstField = fields[0];
    if (!firstField) return;
    const defaultOp = DEFAULT_OPERATOR_BY_TYPE[firstField.type] ?? 'contains';
    const defaultValue: FilterValue =
      firstField.type === 'date' || firstField.type === 'amount'
        ? { min: '', max: '' }
        : firstField.type === 'multiselect'
        ? []
        : firstField.type === 'boolean'
        ? true
        : '';

    setConditions((prev) => [
      ...prev,
      {
        id: uuidv4(),
        fieldKey: firstField.key,
        operator: defaultOp as FilterCondition['operator'],
        value: defaultValue,
      },
    ]);
  }, [fields]);

  const updateCondition = useCallback(
    (id: string, changes: Partial<FilterCondition>) => {
      setConditions((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...changes } : c))
      );
    },
    []
  );

  const removeCondition = useCallback((id: string) => {
    setConditions((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const clearAll = useCallback(() => setConditions([]), []);

  const filteredData = useMemo(
    () => applyFilters(data, conditions),
    [data, conditions]
  );

  return {
    conditions,
    filteredData,
    addCondition,
    updateCondition,
    removeCondition,
    clearAll,
  };
}
