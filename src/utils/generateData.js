import { v4 as uuidv4 } from 'uuid';

const FIRST_NAMES = [
  'Alice', 'Bob', 'Carol', 'David', 'Emma', 'Frank', 'Grace', 'Henry',
  'Isabel', 'Jack', 'Karen', 'Liam', 'Mia', 'Noah', 'Olivia', 'Peter',
  'Quinn', 'Rachel', 'Sam', 'Tara', 'Uma', 'Victor', 'Wendy', 'Xander',
  'Yara', 'Zoe',
];

const LAST_NAMES = [
  'Anderson', 'Brown', 'Chen', 'Davis', 'Evans', 'Foster', 'Garcia',
  'Harris', 'Ivanov', 'Johnson', 'Kim', 'Lopez', 'Miller', 'Nguyen',
  'O\'Brien', 'Patel', 'Quinn', 'Roberts', 'Smith', 'Taylor', 'Ueda',
  'Vargas', 'Williams', 'Xavier', 'Young', 'Zhang',
];

const DEPARTMENTS = [
  'Engineering', 'Marketing', 'Sales', 'Finance', 'HR',
  'Operations', 'Legal', 'Design', 'Product', 'Support',
];

const STATUSES = ['Active', 'Inactive', 'Pending'];

function fakeName(i) {
  const first = FIRST_NAMES[i % FIRST_NAMES.length];
  const last = LAST_NAMES[Math.floor(i / FIRST_NAMES.length) % LAST_NAMES.length];
  return `${first} ${last}`;
}

export function generateData(n = 10000) {
  return Array.from({ length: n }, (_, i) => ({
    id: uuidv4(),
    name: fakeName(i),
    email: `user${i}@example.com`,
    department: DEPARTMENTS[i % DEPARTMENTS.length],
    salary: Math.round(40000 + Math.random() * 120000),
    quantity: Math.floor(Math.random() * 500),
    status: STATUSES[i % STATUSES.length],
  }));
}
