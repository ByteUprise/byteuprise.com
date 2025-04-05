// app/api/blogs/route.ts
import { NextRequest, NextResponse } from "next/server";
import { blogPosts, BlogPost } from "../lib/data";

// GET all blogs or filter by category
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  let filteredPosts: BlogPost[] = blogPosts;

  // Filter by category if provided
  if (category) {
    filteredPosts = blogPosts.filter((post) => post.category === category);
  }

  return NextResponse.json({
    success: true,
    data: filteredPosts,
    total: filteredPosts.length,
  });
}

// Optional: POST to add a new blog (for admin use, no auth required here)
export async function POST(req: NextRequest) {
  const newPost: BlogPost = await req.json();

  // Validate the input (basic check)
  if (!newPost.title || !newPost.category || !newPost.content) {
    return NextResponse.json(
      { success: false, error: "Missing required fields" },
      { status: 400 }
    );
  }

  // Generate a new ID (in a real app, use a database ID)
  const id = (blogPosts.length + 1).toString();
  const postWithId: BlogPost = { ...newPost, id };

  blogPosts.push(postWithId);

  return NextResponse.json({
    success: true,
    data: postWithId,
  });
}