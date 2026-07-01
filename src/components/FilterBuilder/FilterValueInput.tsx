import React from 'react';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  Checkbox,
  ListItemText,
  Switch,
  FormControlLabel,
  OutlinedInput,
  Box,
} from '@mui/material';
import type { FilterField, FilterCondition, FilterValue } from '../../types/filter';

interface Props {
  field: FilterField;
  condition: FilterCondition;
  onChange: (value: FilterValue) => void;
}

// ---------------------------------------------------------------------------
// Renders the correct input widget based on field type + operator
// ---------------------------------------------------------------------------
const FilterValueInput: React.FC<Props> = ({ field, condition, onChange }) => {
  const { type, options = [] } = field;
  const { value } = condition;

  // --- Text ---
  if (type === 'text') {
    return (
      <TextField
        size="small"
        placeholder="Enter value"
        value={typeof value === 'string' ? value : ''}
        onChange={(e) => onChange(e.target.value)}
        sx={{ minWidth: 180 }}
      />
    );
  }

  // --- Number ---
  if (type === 'number') {
    return (
      <TextField
        size="small"
        type="number"
        placeholder="Enter number"
        value={typeof value === 'number' ? value : value === '' ? '' : value}
        onChange={(e) =>
          onChange(e.target.value === '' ? '' : Number(e.target.value))
        }
        sx={{ minWidth: 140 }}
      />
    );
  }

  // --- Date between ---
  if (type === 'date') {
    const range = (value as { min: string; max: string }) ?? { min: '', max: '' };
    return (
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <TextField
          size="small"
          type="date"
          slotProps={{ inputLabel: { shrink: true } }}
          label="From"
          value={range.min}
          onChange={(e) => onChange({ ...range, min: e.target.value })}
          sx={{ minWidth: 150 }}
        />
        <TextField
          size="small"
          type="date"
          slotProps={{ inputLabel: { shrink: true } }}
          label="To"
          value={range.max}
          onChange={(e) => onChange({ ...range, max: e.target.value })}
          sx={{ minWidth: 150 }}
        />
      </Box>
    );
  }

  // --- Amount between ---
  if (type === 'amount') {
    const range = (value as { min: string; max: string }) ?? { min: '', max: '' };
    return (
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <TextField
          size="small"
          type="number"
          label="Min"
          slotProps={{ inputLabel: { shrink: true } }}
          value={range.min}
          onChange={(e) => onChange({ ...range, min: e.target.value })}
          sx={{ minWidth: 120 }}
        />
        <TextField
          size="small"
          type="number"
          label="Max"
          slotProps={{ inputLabel: { shrink: true } }}
          value={range.max}
          onChange={(e) => onChange({ ...range, max: e.target.value })}
          sx={{ minWidth: 120 }}
        />
      </Box>
    );
  }

  // --- Single select ---
  if (type === 'select') {
    return (
      <FormControl size="small" sx={{ minWidth: 160 }}>
        <Select
          value={typeof value === 'string' ? value : ''}
          onChange={(e) => onChange(e.target.value)}
          displayEmpty
        >
          <MenuItem value="" disabled>Select...</MenuItem>
          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // --- Multi-select ---
  if (type === 'multiselect') {
    const selected = Array.isArray(value) ? value : [];
    return (
      <FormControl size="small" sx={{ minWidth: 200 }}>
        <Select
          multiple
          value={selected}
          onChange={(e) => onChange(e.target.value as string[])}
          input={<OutlinedInput />}
          renderValue={(s) => (s as string[]).join(', ')}
          displayEmpty
        >
          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              <Checkbox checked={selected.includes(opt.value)} size="small" />
              <ListItemText primary={opt.label} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // --- Boolean ---
  if (type === 'boolean') {
    return (
      <FormControlLabel
        control={
          <Switch
            checked={value === true || value === 'true'}
            onChange={(e) => onChange(e.target.checked)}
            size="small"
          />
        }
        label={value === true || value === 'true' ? 'True' : 'False'}
      />
    );
  }

  return null;
};

export default FilterValueInput;
