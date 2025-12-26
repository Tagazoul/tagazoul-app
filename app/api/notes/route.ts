// app/api/notes/route.ts

import { prisma } from '@/lib/prisma'; // Make sure you have this import
import { NextResponse } from 'next/server'; // 💡 Using NextResponse simplifies JSON responses


// GET handler to retrieve all notes
export async function GET() {
  try {
    const notes = await prisma.note.findMany({
      // 💡 Sorting: Use 'createdAt' field, ordered 'desc' (descending)
      orderBy: { 
        createdAt: 'desc', 
      },
    });
    
    return NextResponse.json(notes, { status: 200 });

  } catch (error) {
    console.error("Failed to retrieve notes:", error);
    return NextResponse.json({ error: "Failed to retrieve notes" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  // 1. Extract the JSON body
  const body = await request.json(); 
  const { subject, content } = body;

  try {
    // 2. Use Prisma Client to create the new Note
    const newNote = await prisma.note.create({
      data: {
        subject: subject,
        content: content,
        // 'createdAt' and 'updatedAt' are handled automatically by Prisma
      },
    });
    
    return new Response(JSON.stringify(newNote), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
        });

  } catch (error) {
    console.error("Failed to create note:", error);
    // Return an error response
    return new Response(JSON.stringify({ error: "Failed to create note" }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}