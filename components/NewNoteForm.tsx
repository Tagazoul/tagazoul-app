// components/NewNoteForm.tsx

'use client'; // This must be a Client Component to use hooks

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useRouter } from 'next/navigation'; // 💡 We need this hook now!


interface NewNoteFormProps {
  onNoteCreated?: () => void;
}

export function NewNoteForm({ onNoteCreated }: NewNoteFormProps) {
  const router = useRouter(); // 💡 Initialize the router hook
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [isOpen, setIsOpen] = useState(false); // State to control the dialog

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!subject.trim()) {
        alert("Please enter a subject.");
        return;
    }

    const response = await fetch('/api/notes', {      
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ subject, content }),
    });

    if (response.ok) {
        setIsOpen(false);
        // Call the refresh callback if provided
        if (onNoteCreated) {
          onNoteCreated();
        } else {
          // Fallback to router refresh if no callback is provided
          router.refresh(); 
        }
        setSubject('');
        setContent('');
    } else {
      // Handle error (e.g., show a toast or alert)
      alert("Failed to save note.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>+ New Note</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a New Note</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
        <Input 
            placeholder="Subject (Title)" 
            value={subject} 
            onChange={(e) => setSubject(e.target.value)} 
          />
          <Textarea 
            placeholder="Content" 
            value={content} // 💡 Correctly bound to content state
            onChange={(e) => setContent(e.target.value)} // 💡 Correctly uses setContent
          />
          <DialogFooter>
            <Button type="submit">Save Note</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}