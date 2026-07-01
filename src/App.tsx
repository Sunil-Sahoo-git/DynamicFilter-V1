import React, { useState } from 'react';
import { Box, Container, Tab, Tabs, Typography } from '@mui/material';
import { employees } from './data/employees';
import { transactions } from './data/transactions';
import { EMPLOYEE_FILTER_FIELDS, TRANSACTION_FILTER_FIELDS } from './config/filterFields';
import { useFilter } from './hooks/useFilter';
import FilterBuilder from './components/FilterBuilder/FilterBuilder';
import DataTable from './components/DataTable/DataTable';
import TransactionsTable from './components/DataTable/TransactionsTable';
import RecordCount from './components/DataTable/RecordCount';
import type { Employee, Transaction } from './types/filter';

// ---------------------------------------------------------------------------
// Each table view is self-contained — its own filter state via useFilter
// ---------------------------------------------------------------------------

const EmployeesView: React.FC = () => {
  const { conditions, filteredData, addCondition, updateCondition, removeCondition, clearAll } =
    useFilter<Record<string, unknown>>(
      employees as unknown as Record<string, unknown>[],
      EMPLOYEE_FILTER_FIELDS
    );

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <FilterBuilder
          fields={EMPLOYEE_FILTER_FIELDS}
          conditions={conditions}
          onAdd={addCondition}
          onUpdate={updateCondition}
          onRemove={removeCondition}
          onClearAll={clearAll}
        />
      </Box>
      <Box sx={{ mb: 1, display: 'flex', justifyContent: 'flex-end' }}>
        <RecordCount total={employees.length} filtered={filteredData.length} />
      </Box>
      <DataTable data={filteredData as unknown as Employee[]} />
    </>
  );
};

const TransactionsView: React.FC = () => {
  const { conditions, filteredData, addCondition, updateCondition, removeCondition, clearAll } =
    useFilter<Record<string, unknown>>(
      transactions as unknown as Record<string, unknown>[],
      TRANSACTION_FILTER_FIELDS
    );

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <FilterBuilder
          fields={TRANSACTION_FILTER_FIELDS}
          conditions={conditions}
          onAdd={addCondition}
          onUpdate={updateCondition}
          onRemove={removeCondition}
          onClearAll={clearAll}
        />
      </Box>
      <Box sx={{ mb: 1, display: 'flex', justifyContent: 'flex-end' }}>
        <RecordCount total={transactions.length} filtered={filteredData.length} />
      </Box>
      <TransactionsTable data={filteredData as unknown as Transaction[]} />
    </>
  );
};

// ---------------------------------------------------------------------------
// App — tab switcher between Table 1 (Employees) and Table 2 (Transactions)
// ---------------------------------------------------------------------------

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Dynamic Filter System
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Configuration-driven filters — same FilterBuilder, different table schemas
        </Typography>
      </Box>

      <Tabs
        value={activeTab}
        onChange={(_, v) => setActiveTab(v)}
        sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab label={`Table 1 — Employees (${employees.length})`} />
        <Tab label={`Table 2 — Transactions (${transactions.length})`} />
      </Tabs>

      {activeTab === 0 && <EmployeesView />}
      {activeTab === 1 && <TransactionsView />}
    </Container>
  );
};

export default App;
