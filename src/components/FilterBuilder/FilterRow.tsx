import React from 'react';
import { Box, FormControl, IconButton, MenuItem, Select, Tooltip } from '@mui/material';
import { Trash2 } from 'lucide-react';
import type { FilterCondition, FilterField, FilterOperator, FilterValue } from '../../types/filter';
import {
  DEFAULT_OPERATOR_BY_TYPE,
  OPERATORS_BY_TYPE,
} from '../../config/filterFields';
import FilterValueInput from './FilterValueInput';

interface Props {
  condition: FilterCondition;
  fields: FilterField[];
  onUpdate: (id: string, changes: Partial<FilterCondition>) => void;
  onRemove: (id: string) => void;
}

// Default value shape when field type changes
function getDefaultValue(type: string): FilterValue {
  if (type === 'date' || type === 'amount') return { min: '', max: '' };
  if (type === 'multiselect') return [];
  if (type === 'boolean') return true;
  return '';
}

const FilterRow: React.FC<Props> = ({ condition, fields, onUpdate, onRemove }) => {
  const selectedField = fields.find((f) => f.key === condition.fieldKey) ?? fields[0];
  const operatorsForType =
    OPERATORS_BY_TYPE[selectedField.type as keyof typeof OPERATORS_BY_TYPE] ?? [];

  const handleFieldChange = (newKey: string) => {
    const newField = fields.find((f) => f.key === newKey);
    if (!newField) return;
    const defaultOp = DEFAULT_OPERATOR_BY_TYPE[newField.type] as FilterOperator;
    onUpdate(condition.id, {
      fieldKey: newKey,
      operator: defaultOp,
      value: getDefaultValue(newField.type),
    });
  };

  const handleOperatorChange = (newOp: string) => {
    onUpdate(condition.id, { operator: newOp as FilterOperator });
  };

  const handleValueChange = (newVal: FilterValue) => {
    onUpdate(condition.id, { value: newVal });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        flexWrap: 'wrap',
        p: 1.5,
        borderRadius: 1,
        bgcolor: 'grey.50',
        border: '1px solid',
        borderColor: 'grey.200',
      }}
    >
      {/* Field selector */}
      <FormControl size="small" sx={{ minWidth: 160 }}>
        <Select value={condition.fieldKey} onChange={(e) => handleFieldChange(e.target.value)}>
          {fields.map((f) => (
            <MenuItem key={f.key} value={f.key}>
              {f.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Operator selector */}
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <Select
          value={condition.operator}
          onChange={(e) => handleOperatorChange(e.target.value)}
        >
          {operatorsForType.map((op) => (
            <MenuItem key={op.value} value={op.value}>
              {op.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Dynamic value input */}
      <FilterValueInput
        field={selectedField}
        condition={condition}
        onChange={handleValueChange}
      />

      {/* Remove condition */}
      <Tooltip title="Remove filter">
        <IconButton
          size="small"
          color="error"
          onClick={() => onRemove(condition.id)}
          sx={{ ml: 'auto' }}
        >
          <Trash2 size={16} />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default FilterRow;
