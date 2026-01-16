
import { Transaction, TransactionStatus } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-001',
    merchant: 'Upwork Global Inc.',
    category: 'Freelance Income',
    date: 'Oct 24, 2023',
    status: TransactionStatus.SUCCESS,
    amount: 2450.00,
    icon: 'work',
    reference: 'REF-93847291',
  },
  {
    id: 'TXN-002',
    merchant: 'AWS Cloud Services',
    category: 'Technology',
    date: 'Oct 22, 2023',
    status: TransactionStatus.SUCCESS,
    amount: -142.10,
    icon: 'cloud',
  },
  {
    id: 'TXN-003',
    merchant: 'Google Workspace',
    category: 'Software',
    date: 'Oct 20, 2023',
    status: TransactionStatus.PENDING,
    amount: -12.00,
    icon: 'mail',
  },
  {
    id: 'TXN-004',
    merchant: 'Adobe Creative Cloud',
    category: 'Design Tools',
    date: 'Oct 18, 2023',
    status: TransactionStatus.SUCCESS,
    amount: -52.99,
    icon: 'brush',
  },
];

export const MOCK_USER = {
  name: 'Kwame Mensah',
  email: 'kwame@freelance.io',
  accountNumber: '**** **** 8829',
  routingNumber: '021000021',
  balance: 42850.20,
  isVerified: true,
};
