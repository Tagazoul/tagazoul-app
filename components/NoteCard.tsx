// components/NoteCard.tsx (client component)

'use client';

import { useRouter } from 'next/navigation';
import { EditNoteForm } from '@/components/EditNoteForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'; // 💡 NEW IMPORT
import { Badge } from '@/components/ui/badge'; // Optional, but nice for showing dates
import { Button } from '@/components/ui/button';

type NoteCardProps = {
  id: number; // The ID of the note
  subject: string; // The subject of the note
  content: string | null; // The content of the note
  createdAt: Date; // The date the note was created
  index?: number; // Optional index for staggered animations
  onNoteDeleted?: () => void;
  onNoteUpdated?: () => void;
}

const formatDate = (dateString: Date) => {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};
const truncateContent = (text: string | null): string => {
    if (!text) {
        return "No content available.";
    }
    const maxLength = 100;
    if (text.length > maxLength) {
        // substring(0, 100) gets characters from index 0 up to (but not including) 100
        return text.substring(0, maxLength) + '...';
    }
    return text;
};
export function NoteCard({ id, subject, content, createdAt, index = 0, onNoteDeleted, onNoteUpdated }: NoteCardProps) {
  const router = useRouter();

const handleDelete = async () => {
    // 1. Send the DELETE request to our dynamic API route
    const response = await fetch(`/api/notes/${id}`, {
      method: 'DELETE', // 💡 Crucially specifies the DELETE method
    });

    if (response.status === 204) {
      // 2. Success! No content is returned (204), but we know it worked.
      console.log(`Note ${id} deleted successfully.`);
      
      // 3. Call the onNoteDeleted callback if provided
      if (onNoteDeleted) {
        onNoteDeleted();
      } else {
        // Fallback to router refresh if no callback is provided
        router.refresh(); 
      }

    } else {
      // Handle deletion failure
      alert('Failed to delete note.');
      console.error('Deletion failed with status:', response.status);
    }
  };

return (
    <Card 
      className="transition-all hover:shadow-lg hover:border-primary animate-slide-in-bottom"
      style={{ animationDelay: `${index * 100}ms` }}
    >
        <CardHeader>
        <CardTitle className="truncate">{subject}</CardTitle>
        <div className="flex justify-between items-center text-sm text-muted-foreground mt-2">
            <Badge variant="secondary">
                Created: {formatDate(createdAt)} 
            </Badge>
        </div>
        </CardHeader>
        <CardContent>
        <p className="text-sm text-gray-600 line-clamp-3">
            {truncateContent(content)} 
        </p>

        <div className="flex justify-end space-x-2 mt-4">
            
            <EditNoteForm 
            id={id}
            subject={subject}
            content={content}
            onNoteUpdated={onNoteUpdated}
            /> 
            
            <Button onClick={handleDelete} variant="destructive" size="sm">
            Delete
            </Button>

        </div>
        </CardContent>
    </Card>
  );
}