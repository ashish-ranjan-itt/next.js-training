import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { authenticateRequest } from "@/lib/auth/middleware";
import { taskSchema } from "@/schemas/task.schema";

export async function GET() {
  try {
    const { userId } = await authenticateRequest();

    const tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, tasks });
  } catch (error) {
    console.error("Get tasks error:", error);
    return NextResponse.json(
      { success: false, message: "Authentication required" },
      { status: 401 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await authenticateRequest();

    const body = await request.json();
    const validation = taskSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { title, description, status } = validation.data;

    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        status,
        userId,
      },
    });

    return NextResponse.json({ success: true, task }, { status: 201 });
  } catch (error) {
    console.error("Create task error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create task" },
      { status: 500 }
    );
  }
}
