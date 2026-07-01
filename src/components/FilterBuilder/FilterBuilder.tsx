import React from 'react';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { Plus, X } from 'lucide-react';
import type { FilterCondition, FilterField } from '../../types/filter';
import FilterRow from './FilterRow';

interface Props {
  fields: FilterField[];
  conditions: FilterCondition[];
  onAdd: () => void;
  onUpdate: (id: string, changes: Partial<FilterCondition>) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

const FilterBuilder: React.FC<Props> = ({
  fields,
  conditions,
  onAdd,
  onUpdate,
  onRemove,
  onClearAll,
}) => {
  return (
    <Box
      sx={{
        border: '1px solid',
        borderColor: 'grey.300',
        borderRadius: 2,
        p: 2,
        bgcolor: 'background.paper',
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, flexGrow: 1 }}>
          Filters
        </Typography>
        {conditions.length > 0 && (
          <Button
            size="small"
            color="error"
            variant="text"
            startIcon={<X size={14} />}
            onClick={onClearAll}
          >
            Clear All
          </Button>
        )}
      </Box>

      {conditions.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          No filters applied. Click "Add Filter" to start filtering.
        </Typography>
      )}

      {/* Condition rows */}
      {conditions.length > 0 && (
        <Stack spacing={1} sx={{ mb: 1.5 }}>
          {conditions.map((cond, idx) => (
            <React.Fragment key={cond.id}>
              {idx > 0 && (
                <Typography variant="caption" color="text.secondary" sx={{ pl: 0.5 }}>
                  AND
                </Typography>
              )}
              <FilterRow
                condition={cond}
                fields={fields}
                onUpdate={onUpdate}
                onRemove={onRemove}
              />
            </React.Fragment>
          ))}
        </Stack>
      )}

      <Divider sx={{ mb: 1.5 }} />

      {/* Add filter button */}
      <Button
        size="small"
        variant="outlined"
        startIcon={<Plus size={14} />}
        onClick={onAdd}
      >
        Add Filter
      </Button>
    </Box>
  );
};

export default FilterBuilder;
