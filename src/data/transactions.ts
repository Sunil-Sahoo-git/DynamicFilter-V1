import type { Transaction } from '../types/filter';

const methods: Transaction['paymentMethod'][] = ['Card', 'Bank', 'UPI'];
const statuses: Transaction['status'][] = ['Success', 'Failed', 'Pending'];
const categories = ['Electronics', 'Travel', 'Food', 'Healthcare', 'Education', 'Retail', 'Utilities', 'Entertainment'];
const tagPool = ['online', 'offline', 'recurring', 'one-time', 'international', 'domestic', 'corporate', 'personal'];

const customers = [
  'Alice Johnson', 'Bob Martinez', 'Carol White', 'David Kim', 'Emma Davis',
  'Frank Lee', 'Grace Chen', 'Henry Wilson', 'Iris Taylor', 'Jack Brown',
  'Karen Anderson', 'Liam Thomas', 'Mia Jackson', 'Noah Harris', 'Olivia Martin',
  'Paul Garcia', 'Quinn Robinson', 'Rachel Clark', 'Sam Lewis', 'Tina Walker',
  'Uma Patel', 'Victor Nguyen', 'Wendy Scott', 'Xander Hall', 'Yara Adams',
];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

export const transactions: Transaction[] = Array.from({ length: 52 }, (_, i) => {
  const id = i + 1;
  const method = pick(methods, i + 1);
  const status = pick(statuses, i + 2);
  const category = pick(categories, i);
  const tag1 = pick(tagPool, i);
  const tag2 = pick(tagPool, i + 3);
  const amount = Math.round((50 + (id * 137.7) % 4950) * 100) / 100;
  const day = String((id % 28) + 1).padStart(2, '0');
  const month = String((id % 12) + 1).padStart(2, '0');
  const year = id % 3 === 0 ? '2023' : id % 3 === 1 ? '2024' : '2022';
  const isRefunded = id % 7 === 0 || status === 'Failed';

  return {
    id,
    transactionId: `TXN-${String(id).padStart(4, '0')}`,
    customerName: pick(customers, i),
    amount,
    currency: id % 5 === 0 ? 'EUR' : 'USD',
    paymentMethod: method,
    status,
    isRefunded,
    date: `${day}-${month}-${year}`,
    category,
    tags: [tag1, tag2],
  };
});
