// components/EditNoteForm.tsx

'use client'; // Must be a Client Component

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface EditNoteFormProps {
  id: number; 
  subject: string;
  content: string | null;
  onNoteUpdated?: () => void;
}

export function EditNoteForm({ id, subject, content, onNoteUpdated }: EditNoteFormProps) {
  // 💡 State is initialized with the existing data from props
  const [currentSubject, setCurrentSubject] = useState(subject);
  const [currentContent, setCurrentContent] = useState(content);
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();

// components/EditNoteForm.tsx (inside the EditNoteForm function)

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentSubject.trim()) {
        alert("The subject cannot be empty.");
        return;
    }

    // 1. Send the PATCH request to the specific note's ID endpoint
    const response = await fetch(`/api/notes/${id}`, {
      method: 'PATCH', // 💡 Correct method for updating
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        subject: currentSubject, // Send the updated state values
        content: currentContent 
      }),
    });

    if (response.ok) {
      // 2. Success! Close the dialog and refresh the main page data
      setIsOpen(false); 
      // Call the onNoteUpdated callback if provided
      if (onNoteUpdated) {
        onNoteUpdated();
      } else {
        // Fallback to router refresh if no callback is provided
        router.refresh(); 
      }
      console.log(`Note ${id} updated successfully.`);
    } else {
      alert("Failed to update note.");
      console.error('Update failed with status:', response.status);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">Edit</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Note</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleUpdate} className="grid gap-4 py-4">
          <Input
            id="subject"
            placeholder="Subject (Title)"
            value={currentSubject}
            onChange={(e) => setCurrentSubject(e.target.value)}
            className="col-span-3"
          />
          <Textarea
            id="content"
            placeholder="Content"
            value={currentContent ?? ''} // Handle null case
            onChange={(e) => setCurrentContent(e.target.value)}
            className="col-span-3"
          />
          <DialogFooter>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}