import { readMyPosts } from "@/lib/file-db";
import { NextResponse } from "next/server";

export async function GET() {
  const posts = await readMyPosts();

  return NextResponse.json(posts);
}
