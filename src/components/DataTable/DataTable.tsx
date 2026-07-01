import React, { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from '@mui/material';
import type { Employee } from '../../types/filter';

interface Props {
  data: Employee[];
}

type SortDir = 'asc' | 'desc';
type SortKey = keyof Employee | 'address.city' | 'address.state';

const columns: { key: SortKey; label: string; sortable: boolean }[] = [
  { key: 'name',              label: 'Name',        sortable: true  },
  { key: 'department',        label: 'Department',  sortable: true  },
  { key: 'role',              label: 'Role',        sortable: true  },
  { key: 'salary',            label: 'Salary',      sortable: true  },
  { key: 'joinDate',          label: 'Join Date',   sortable: true  },
  { key: 'isActive',          label: 'Active',      sortable: true  },
  { key: 'skills',            label: 'Skills',      sortable: false },
  { key: 'address.city',      label: 'City',        sortable: true  },
  { key: 'projects',          label: 'Projects',    sortable: true  },
  { key: 'performanceRating', label: 'Rating',      sortable: true  },
];

function getCellValue(record: Employee, key: SortKey): unknown {
  if (key === 'address.city') return record.address.city;
  if (key === 'address.state') return record.address.state;
  return record[key as keyof Employee];
}

function renderCell(record: Employee, key: SortKey): React.ReactNode {
  const val = getCellValue(record, key);

  if (key === 'isActive') {
    return (
      <Chip
        size="small"
        label={val ? 'Active' : 'Inactive'}
        color={val ? 'success' : 'default'}
        variant="outlined"
      />
    );
  }

  if (key === 'skills') {
    const skills = val as string[];
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
        {skills.slice(0, 3).map((s) => (
          <Chip key={s} label={s} size="small" variant="outlined" />
        ))}
        {skills.length > 3 && (
          <Chip label={`+${skills.length - 3}`} size="small" />
        )}
      </Box>
    );
  }

  if (key === 'salary') {
    return `$${Number(val).toLocaleString()}`;
  }

  if (key === 'performanceRating') {
    return `⭐ ${val}`;
  }

  return String(val ?? '');
}

const DataTable: React.FC<Props> = ({ data }) => {
  const [sortKey, setSortKey]   = useState<SortKey>('name');
  const [sortDir, setSortDir]   = useState<SortDir>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sorted = useMemo(() => {
    return [...data].sort((a, b) => {
      const av = getCellValue(a, sortKey);
      const bv = getCellValue(b, sortKey);
      if (av === bv) return 0;
      const cmp = String(av) < String(bv) ? -1 : 1;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [data, sortKey, sortDir]);

  if (data.length === 0) {
    return (
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          No results found
        </Typography>
        <Typography variant="body2" color="text.disabled">
          Try adjusting or clearing your filters.
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell
                key={col.key}
                sx={{ fontWeight: 600, bgcolor: 'grey.50', whiteSpace: 'nowrap' }}
              >
                {col.sortable ? (
                  <TableSortLabel
                    active={sortKey === col.key}
                    direction={sortKey === col.key ? sortDir : 'asc'}
                    onClick={() => handleSort(col.key)}
                  >
                    {col.label}
                  </TableSortLabel>
                ) : (
                  col.label
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {sorted.map((row) => (
            <TableRow key={row.id} hover>
              {columns.map((col) => (
                <TableCell key={col.key} sx={{ whiteSpace: 'nowrap' }}>
                  {renderCell(row, col.key)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DataTable;
