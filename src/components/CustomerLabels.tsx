import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useApi } from '@/context/ApiContext';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { toast } from 'sonner';

type Label = {
  id: number;
  name: string;
  description?: string;
};

type CustomerLabelsProps = {
  customerId: string | undefined;
};

export function CustomerLabels({ customerId }: CustomerLabelsProps) {
  const api = useApi();
  const [labels, setLabels] = useState<Label[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newLabelName, setNewLabelName] = useState('');
  const [newLabelDesc, setNewLabelDesc] = useState('');

  // Fetch labels for the customer
  useEffect(() => {
    if (!customerId) return;
    api
      .get<Label[]>(`/customers/${customerId}/labels`)
      .then((res) => setLabels(res.data))
      .catch(() => toast.error('Failed to fetch labels'));
  }, [customerId, api]);

  const addLabel = async () => {
    if (!newLabelName) return;
    try {
      const res = await api.post<Label>(`/customers/${customerId}/labels`, {
        name: newLabelName,
        description: newLabelDesc,
      });
      setLabels([...labels, res.data]);
      setNewLabelName('');
      setNewLabelDesc('');
      toast.success('Succesfully added label');
    } catch {
      toast.error('Failed to add label');
    }
  };

  const updateLabel = async (
    id: number,
    name: string,
    description?: string
  ) => {
    try {
      const res = await api.put<Label>(
        `/customers/${customerId}/labels/${id}`,
        {
          name,
          description,
        }
      );
      setLabels(labels.map((l) => (l.id === id ? res.data : l)));
      toast.success('Succesfully updated label');
    } catch {
      toast.error('Failed to update label');
    }
  };

  return (
    <>
      <Button variant="outline" onClick={() => setShowModal(true)}>
        Manage Labels
      </Button>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mange Labels</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            {labels.map((label) => (
              <div
                key={label.id}
                className="flex justify-between items-center border p-2 rounded"
              >
                <div>
                  <p className="font-medium">{label.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {label.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const newName = prompt('Edit label name', label.name);
                      const newDesc = prompt(
                        'Edit description',
                        label.description || ''
                      );
                      if (newName !== null)
                        updateLabel(label.id, newName, newDesc || undefined);
                    }}
                  >
                    Edit
                  </Button>
                </div>
              </div>
            ))}

            <div className="flex gap-2 mt-4">
              <Input
                placeholder="Label Name"
                value={newLabelName}
                onChange={(e) => setNewLabelName(e.target.value)}
              />
              <Input
                placeholder="Description"
                value={newLabelDesc}
                onChange={(e) => setNewLabelDesc(e.target.value)}
              />
              <Button onClick={addLabel}>Add</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
