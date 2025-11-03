import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Button } from './ui/button';
import type { Customer } from '@/models/customer';
import axios from 'axios';

// Set up API url based on whether or not we are on dev or prod
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

function NewCustomerForm() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const newCustomer: Customer = {
      id: 0,
      customerId: formData.get('customerId') as string,
      name: formData.get('name') as string,
      vatNumber: formData.get('vatNumber') as string,
      address: formData.get('address') as string,
      phoneNumber: formData.get('phoneNumber') as string | null,
      email: formData.get('email') as string | null,
      deactivationDate: null,
    };

    try {
      const response = await api.post('/customer', newCustomer);
      console.log('Customer created:', response.data);
      e.currentTarget?.reset();
    } catch (error) {
      console.error('Error creating customer:', error);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Card className="w-130">
          <FieldSet className="ml-10 mr-10 mt-5 mb-5">
            <FieldLegend className="mb-10">Create New Customer</FieldLegend>
            <FieldGroup>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="name">Customer Name</FieldLabel>
                  <Input id="name" name="name" autoComplete="off" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="vatNumber">VAT number</FieldLabel>
                  <Input
                    id="vatNumber"
                    name="vatNumber"
                    autoComplete="off"
                    required
                  />
                </Field>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Field className="col-span-2">
                  <FieldLabel htmlFor="address">Address</FieldLabel>
                  <Input
                    id="address"
                    name="address"
                    autoComplete="off"
                    required
                  />
                </Field>
                <Field className="col-span-1">
                  <FieldLabel htmlFor="customerId">Customer ID</FieldLabel>
                  <Input
                    id="customerId"
                    name="customerId"
                    autoComplete="off"
                    type="number"
                    required
                  />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="phoneNumber">Phone</FieldLabel>
                  <Input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    autoComplete="off"
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="off"
                    required
                  />
                </Field>
              </div>
            </FieldGroup>
            <div className="flex justify-center mt-5">
              <Button type="submit" className="w-25">
                Create
              </Button>
            </div>
          </FieldSet>
        </Card>
      </form>
    </>
  );
}

export default NewCustomerForm;
