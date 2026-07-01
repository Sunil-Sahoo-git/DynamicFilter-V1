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
import type { Transaction } from '../../types/filter';

interface Props {
  data: Transaction[];
}

type SortKey = keyof Transaction;
type SortDir = 'asc' | 'desc';

const columns: { key: SortKey; label: string; sortable: boolean }[] = [
  { key: 'transactionId', label: 'Txn ID',         sortable: true  },
  { key: 'customerName',  label: 'Customer',        sortable: true  },
  { key: 'amount',        label: 'Amount',          sortable: true  },
  { key: 'currency',      label: 'Currency',        sortable: true  },
  { key: 'paymentMethod', label: 'Payment Method',  sortable: true  },
  { key: 'status',        label: 'Status',          sortable: true  },
  { key: 'isRefunded',    label: 'Refunded',        sortable: true  },
  { key: 'date',          label: 'Date',            sortable: true  },
  { key: 'category',      label: 'Category',        sortable: true  },
  { key: 'tags',          label: 'Tags',            sortable: false },
];

const statusColor: Record<Transaction['status'], 'success' | 'error' | 'warning'> = {
  Success: 'success',
  Failed:  'error',
  Pending: 'warning',
};

function renderCell(row: Transaction, key: SortKey): React.ReactNode {
  const val = row[key];

  if (key === 'amount') return `$${Number(val).toLocaleString()}`;

  if (key === 'status') {
    const s = val as Transaction['status'];
    return <Chip size="small" label={s} color={statusColor[s]} variant="outlined" />;
  }

  if (key === 'isRefunded') {
    return (
      <Chip
        size="small"
        label={val ? 'Yes' : 'No'}
        color={val ? 'warning' : 'default'}
        variant="outlined"
      />
    );
  }

  if (key === 'paymentMethod') {
    const colors: Record<string, 'primary' | 'secondary' | 'info'> = {
      Card: 'primary', Bank: 'secondary', UPI: 'info',
    };
    return (
      <Chip
        size="small"
        label={String(val)}
        color={colors[String(val)] ?? 'default'}
        variant="outlined"
      />
    );
  }

  if (key === 'tags') {
    return (
      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
        {(val as string[]).map((t) => (
          <Chip key={t} label={t} size="small" variant="outlined" />
        ))}
      </Box>
    );
  }

  return String(val ?? '');
}

const TransactionsTable: React.FC<Props> = ({ data }) => {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
  };

  const sorted = useMemo(() => {
    return [...data].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === bv) return 0;
      const cmp = String(av) < String(bv) ? -1 : 1;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [data, sortKey, sortDir]);

  if (data.length === 0) {
    return (
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">No results found</Typography>
        <Typography variant="body2" color="text.disabled">Try adjusting or clearing your filters.</Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.key} sx={{ fontWeight: 600, bgcolor: 'grey.50', whiteSpace: 'nowrap' }}>
                {col.sortable ? (
                  <TableSortLabel
                    active={sortKey === col.key}
                    direction={sortKey === col.key ? sortDir : 'asc'}
                    onClick={() => handleSort(col.key)}
                  >
                    {col.label}
                  </TableSortLabel>
                ) : col.label}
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

export default TransactionsTable;
