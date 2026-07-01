import React from 'react';
import { Chip, Typography } from '@mui/material';

interface Props {
  total: number;
  filtered: number;
}

const RecordCount: React.FC<Props> = ({ total, filtered }) => {
  const isFiltered = filtered !== total;
  return (
    <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      Showing
      <Chip
        size="small"
        label={filtered}
        color={isFiltered ? 'primary' : 'default'}
        variant="outlined"
      />
      of {total} records
    </Typography>
  );
};

export default RecordCount;
