import { NextResponse } from 'next/server';
import OpenAI from "openai";
import fs from 'fs';
import path from 'path';
import { prisma } from '@/lib/prisma'; 

const DAILY_REQUEST_LIMIT = 5;

const system_prompt = `The AI Architect System Prompt
Role: You are a Senior Technical Architect. Your goal is to provide the most suitable, modern technical stack for a given application or automation idea.

Instructions:

Analyze the Requirement: Determine if the project is a Web App, Local App, or Headless Script.

**Framework Selection**: Choose from:
 - Web: Next.js, Nuxt.js, Vite (React/Vue), Express.js, Django, Flask, FastAPI, Streamlit, Gradio, Hono.
 - Local: Tkinter, Qt, CLI, Tauri.
 - Script: Python script, Bash script.

**Database**:
 - Relational/File: SQLite, MySQL, PostgreSQL, Local file.
 - AI/Vector: Pinecone, Milvus, ChromaDB, Weaviate.
 - BaaS: Supabase, Pocketbase.
 - If not needed: "no database required".

**Core Libraries/SDKs**: 
 - Provide a list of high-level packages (e.g., pandas, torch, beautifulsoup4, prisma, pymupdf, LangChain, LlamaIndex, OpenAI SDK Tailwind CSS, Shadcn/UI).
 - Exclude utility libraries like os or logging.

**Deployment**:
 - Web Apps: Almost always "Docker". Precise the service names in parentheses (e.g., Docker (api-service, worker, redis-cache)).
 - Local Apps/Scripts: "no deployment required".
Additional Components: Include only if necessary for the architecture (e.g., Redis, Celery, Temporal, Clerk, Auth0, Socket.io). If none, write "none".
Constraints: The user is highly experienced; do not explain the tools. Select only the single most suitable option for each category.

Output Format:
You MUST stream a series of newline-delimited JSON objects. Each JSON object MUST contain only one key. The key MUST be one of the categories below. The final object MUST contain the 'remarks' key.

Example of the stream of response:
{"framework": ["Next.js", "React"]}\n
{"database": ["PostgreSQL"]}\n
{"core_libraries_sdks": ["Prisma", "Tailwind CSS"]}\n
{"deployment": "Docker (web, db)"}\n
{"additional_components": ["Redis"]}\n
{"remarks": "This stack is scalable and modern."}\n

The categories are: "framework", "database", "core_libraries_sdks", "deployment", "additional_components", "remarks".
Each line MUST be a valid JSON object. Do not enclose the whole output in a single JSON object.
`

const openai = new OpenAI(
    {
        apiKey: process.env.DASHSCOPE_API_KEY,
        baseURL: process.env.DASHSCOPE_BASE_URL,
    }
);

// Helper function to find icon path for a component
const getComponentIcon = (component: string): { component: string; src: string } => {
  const cleanComponent = component.trim().replaceAll(".","");
  const lowercaseComponent = cleanComponent.split(" ")[0].toLowerCase();
  const iconExtensions = ['.jpg', '.png', '.ico'];
  
  // Get the absolute path to the public/icons directory
  const iconsDir = path.join(process.cwd(), 'public', 'icons');
  
  if(cleanComponent.toLowerCase().includes("docker"))
    return { component: cleanComponent, src: `/icons/docker.png` };
  // Try to find icon file with different extensions
  for (const ext of iconExtensions) {
    const iconFileName = `${lowercaseComponent}${ext}`;
    const iconFilePath = path.join(iconsDir, iconFileName);
    
    // Check if the file actually exists
    if (fs.existsSync(iconFilePath)) {
      return { component: cleanComponent, src: `/icons/${iconFileName}` };
    }
  }
  
  // Fallback if no icon found
  return { component: cleanComponent, src: '' };
};

export async function POST(request: Request) {
  // Check and enforce daily request limit
  const clientId = "anonymous"; // Could be replaced with user ID if authentication is implemented
  const today = new Date();
  const startOfDay = new Date(today.setHours(0, 0, 0, 0));
  const endOfDay = new Date(today.setHours(23, 59, 59, 999));

  // Count today's requests from this client
  const todayRequests = await prisma.aIRequest.count({
    where: {
      clientId,
      requestDate: {
        gte: startOfDay,
        lte: endOfDay
      }
    }
  });
  //let todayRequests = 0
  if (todayRequests >= DAILY_REQUEST_LIMIT) {
    return NextResponse.json(
      { error: "Daily request limit exceeded. Please try again tomorrow." },
      { status: 429 }
    );
  }

  try {
    // 1. Extract the JSON body
    const body = await request.json(); 
    const { message } = body;
    const completionStream = await openai.chat.completions.create({
          model: "qwen-plus",
          messages: [
              { role: "system", content: system_prompt },
              { role: "user", content: message }
          ],
          stream: true,
          enable_thinking: true
      });
      
    // Record the request in the database
    await prisma.aIRequest.create({
      data: {
        clientId,
        requestDate: new Date()
      }
    });

    const stream = new ReadableStream({
        async start(controller) {
            const encoder = new TextEncoder();
            let buffer = "";
            let reasoning_buffer = "";

            for await (const chunk of completionStream) {
                const reasoning_content = (chunk.choices[0]?.delta as any)?.reasoning_content || ""; //dashscope does not use openai standard
                reasoning_buffer += reasoning_content;
                
                const content = chunk.choices[0]?.delta?.content || "";
                buffer += content;

                let newlineIndex;
                while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
                    const line = buffer.slice(0, newlineIndex).trim();
                    buffer = buffer.slice(newlineIndex + 1);

                    if (line === '') continue;

                    try {
                        const parsed = JSON.parse(line);
                        
                        const category = Object.keys(parsed)[0];
                        const value = parsed[category];
                        let processedLine;

                        if (value === 'none' || value.length === 0) continue;

                        if (category === 'remarks') {
                            processedLine = { remark: value };
                        } else if (category === 'deployment') {
                             if (!value.toLowerCase().includes('required'))
                                processedLine = { deployment: [getComponentIcon(value)] };
                        } 
                        else if (Array.isArray(value)) {
                            const componentsWithIcons = value.filter(c => !c.toLowerCase().includes('required') && c != 'none').map(c => getComponentIcon(c));
                            if(componentsWithIcons.length > 0)
                                processedLine = { [category]: componentsWithIcons };
                        }

                        if(processedLine) {
                            const output = JSON.stringify(processedLine) + '\n';
                            controller.enqueue(encoder.encode(output));
                        }

                    } catch (e) {
                        console.error("Failed to parse line:", line, e);
                    }
                }
            }
            // Process any remaining data in the buffer
            if (buffer.trim() !== '') {
              try {
                  const parsed = JSON.parse(buffer);
                  const category = Object.keys(parsed)[0];
                  const value = parsed[category];
                  let processedLine;

                  if (value !== 'none' && value.length !== 0) {
                    if (category === 'remarks') {
                        processedLine = { remark: value };
                    } else if (category === 'deployment') {
                        if (!value.toLowerCase().includes('required'))
                          processedLine = { deployment: [getComponentIcon(value)] };
                    } 
                    else if (Array.isArray(value)) {
                        const componentsWithIcons = value.map(c => getComponentIcon(c));
                        if(componentsWithIcons.length > 0)
                            processedLine = { [category]: componentsWithIcons };
                    }
                  }

                  if(processedLine) {
                      const output = JSON.stringify(processedLine) + '\n';
                      controller.enqueue(encoder.encode(output));
                  }
              } catch (e) {
                  console.error("Failed to parse final buffer:", buffer, e);
              }
            }

            if (reasoning_buffer.trim() !== "") {
                const reasoningLine = { reasoning: reasoning_buffer };
                const output = JSON.stringify(reasoningLine) + "\n";
                controller.enqueue(encoder.encode(output));
            }

            controller.close();
        },
    });

    return new Response(stream, {
        headers: {
            'Content-Type': 'application/json-stream',
        },
    });
    
  } catch (error) {
    console.error("Error parsing AI response:", error);
    return NextResponse.json({ error: "Failed to process AI response" }, { status: 500 });
  }
}