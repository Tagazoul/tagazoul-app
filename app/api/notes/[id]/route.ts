// app/api/notes/[id]/route.ts

import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

interface Params {
  params: Promise<{
    id: string; 
  }>;
}

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params; // The ID of the note to update
  
  try {
    const body = await request.json(); 
    const { subject, content } = body; // The data to update

    // 💡 Prisma update logic
    const updatedNote = await prisma.note.update({
      where: {
        id: parseInt(id), //1. Find the note where the ID matches the URL param
      },
      data: {
        subject: subject, // 2. Set the new subject
        content: content, // 3. Set the new content
        // 'updatedAt' is automatically managed by Prisma's @updatedAt directive
      },
    });
    
    // Return the updated note with a 200 OK status
    return NextResponse.json(updatedNote, { status: 200 });
  } catch (error) {
    console.error(`Failed to update note with ID ${id}:`, error);
    // You might want to check for 'RecordNotFound' errors here!
    return NextResponse.json({ error: "Failed to update note" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;
  console.log(id);
  try {
    await prisma.note.delete({
      where: {
        id: parseInt(id),
      },
    });
    // Return a 204 No Content status for a successful deletion
    return new Response(null, { status: 204 }); 
  } catch (error) {
    console.error(`Failed to delete note with ID ${id}:`, error);
    return NextResponse.json({ error: "Failed to delete note" }, { status: 500 });
  }
}