import { createMoment, deleteMoment, readPosts, updateMomentReaction } from "@/lib/file-db";
import { NextResponse } from "next/server";

export async function GET() {
  const posts = await readPosts();

  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  try {
    const moment = await req.json();

    const createdMoment = await createMoment(moment);

    return NextResponse.json(createdMoment, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to create moment",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { message: "Moment id is required" },
        { status: 400 },
      );
    }

    await deleteMoment(id);

    return NextResponse.json({
      message: "Moment deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to delete moment" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, action, add } = await req.json();

    const moment = await updateMomentReaction(id, action, add);

    return NextResponse.json(moment);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update moment" },
      { status: 500 },
    );
  }
}
