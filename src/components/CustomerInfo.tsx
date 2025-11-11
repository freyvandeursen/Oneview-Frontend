import type { Customer } from '@/models/customer';
import { Card, CardContent } from '@/components/ui/card';

interface CustomerInfoProps {
  customer: Customer;
}

export function CustomerInfo({ customer }: CustomerInfoProps) {
  // Placeholder contacts
  // Disse skal selvfølgelig hentes via Backend når vi engang får det på plads!
  const dummyContacts = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      title: 'Key Account Manager',
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@example.com',
      title: 'CEO & Founder',
    },
    {
      id: 3,
      name: 'Hanne Sommer',
      email: 'haso@eaaa.dk',
      title: 'ScrumLord',
    },
  ];

  return (
    <Card className="flex-1 shadow-md">
      <CardContent className="flex flex-col justify-between h-full space-y-4">
        <div className="space-y-4 border-b border-muted/50 pb-4">
          {/* Header */}
          <div className="flex justify-center items-center gap-4">
            <span className="px-6 py-3 rounded-xl bg-primary/5 text-primary font-semibold text-xl">
              {customer.name}
            </span>
          </div>

          {/* Customer Info */}
          <div className="space-y-2">
            <p className="text-sm font-semibold">{customer.customerId}</p>
            <p className="text-sm text-muted-foreground">{customer.address}</p>
            <p className="text-sm text-muted-foreground">
              VAT number: {customer.vatNumber}
            </p>
            <p className="text-sm text-muted-foreground">
              Email: {customer.email}
            </p>
            <p className="text-sm text-muted-foreground">
              Phone: {customer.phoneNumber}
            </p>
          </div>
        </div>

        {/* Middle Section - What do we want here? */}
        <div>
          <p className="text-sm text-muted-foreground">
            What the hell goes here?
          </p>
        </div>

        {/* Contacts Section */}
        <div className="pt-4 border-t border-muted/50 space-y-2">
          <div className="space-y-1">
            {dummyContacts.map((contact) => (
              <div
                key={contact.id}
                className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50"
              >
                <div className="flex flex-col">
                  <span className="font-medium text-left">{contact.name}</span>
                  <span className="text-xs text-muted-foreground text-left">
                    {contact.title}
                  </span>
                </div>

                <span className="text-sm text-muted-foreground">
                  {contact.email}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
