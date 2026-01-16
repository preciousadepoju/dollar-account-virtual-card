
export enum TransactionStatus {
  SUCCESS = 'SUCCESS',
  PENDING = 'PENDING',
  FAILED = 'FAILED',
}

export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  date: string;
  status: TransactionStatus;
  amount: number;
  icon: string;
  reference?: string;
}

export interface User {
  name: string;
  email: string;
  accountNumber: string;
  routingNumber: string;
  balance: number;
  isVerified: boolean;
}
