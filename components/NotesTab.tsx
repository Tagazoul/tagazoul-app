// components/NotesTab.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { NoteCard } from './NoteCard';
import { NewNoteForm } from './NewNoteForm';
import { Skeleton } from './ui/skeleton';

type Note = {
  id: number;
  subject: string;
  content: string | null;
  createdAt: Date;
  updatedAt: Date;
};

// Skeleton component for note cards
export function SkeletonNoteCard() {
  return (
    <div className="flex flex-col space-y-3 bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      <div className="space-y-2">
        <Skeleton className="h-6 w-[200px] rounded" />
        <Skeleton className="h-4 w-[150px] rounded" />
      </div>
      <Skeleton className="h-20 w-full rounded" />
      <div className="flex justify-end space-x-2">
        <Skeleton className="h-9 w-20 rounded" />
        <Skeleton className="h-9 w-24 rounded" />
      </div>
    </div>
  );
}

const NotesTab: React.FC = () => {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch notes function that can be called internally and externally
  const fetchNotes = async () => {
    setLoading(true);
    try {
      //artificial loading time
      await new Promise(resolve => setTimeout(resolve, 500));
      const response = await fetch('/api/notes', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('Failed to retrieve notes');
      }
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to retrieve notes');
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch on component mount
  useEffect(() => {
    fetchNotes();
  }, []);

  // Function to refresh notes - passed to NewNoteForm
  const refreshNotes = () => {
    fetchNotes();
  };

  // Handle the case where there's an error fetching the data
  if (loading) {
    return (
      <div className="container mx-auto p-8">
        <h2 className="text-3xl font-bold mb-2 text-center">My Notes</h2>
        <p className="mb-8 text-center text-muted-foreground">Total notes: 0</p>

        {/* Header and Create Button Side-by-Side */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Your Notes</h3>
          <NewNoteForm onNoteCreated={refreshNotes} />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5].map((item) => (
            <SkeletonNoteCard key={item} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-8 text-center">
        <p className="text-red-500">Error loading notes. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h2 className="text-3xl font-bold mb-2 text-center">My Notes</h2>
      <p className="mb-8 text-center text-muted-foreground">Total notes: {notes?.length ?? 0}</p>

      {/* Header and Create Button Side-by-Side */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Your Notes</h3>
        <NewNoteForm onNoteCreated={refreshNotes} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {notes?.map((note, index) => (
          <NoteCard 
            key={note.id}
            id={note.id}
            subject={note.subject}
            content={note.content}
            createdAt={note.createdAt}
            index={index}
            onNoteDeleted={refreshNotes}
            onNoteUpdated={refreshNotes}
          />
        ))}
      </div>

      {/* Handle Empty State */}
      {(!notes || notes.length === 0) && (
        <p className="text-center text-gray-500 mt-12">
          No notes found. Click "+ New Note" to get started!
        </p>
      )}
    </div>
  );
};

export default NotesTab;