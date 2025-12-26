// app/api/blog/route.ts
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export async function GET() {
  try {
    const contentDir = path.join(process.cwd(), "content");
    
    // Check if directory exists to avoid crashes
    if (!fs.existsSync(contentDir)) {
      return NextResponse.json({ error: "Content directory not found" }, { status: 404 });
    }

    const files = fs.readdirSync(contentDir);

    const articles = files
      .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
      .map((filename) => {
        const filePath = path.join(contentDir, filename);
        const fileContent = fs.readFileSync(filePath, "utf-8");
        
        // matter() extracts the metadata (data) and the content
        const { data, content } = matter(fileContent);

        return {
          slug: filename.replace(/\.mdx?$/, ""),
          title: data.title || "Untitled",
          date: data.date || "Unknown Date",
          description: data.description || content.slice(0, 100) + "...",
          ...data, // Spread any other custom frontmatter fields
        };
      })
      // Optional: Sort by date descending
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return NextResponse.json(articles);
  } catch (error) {
    console.error("Failed to read blog articles:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}