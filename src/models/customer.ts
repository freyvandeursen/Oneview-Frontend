export type Customer = {
  id: number;
  customerId: string | null;
  name: string;
  address: string;
  phoneNumber: string | null;
  email: string | null;
  vatNumber: string;
  deactivationDate: Date | null;
};
