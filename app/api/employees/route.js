import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongoose";
import Employee from "../../../models/Employee";
import { employeeSchema } from "../../../lib/validation";

// Connect once
await connectDB();

// GET all
export async function GET() {
    const employees = await Employee.find().sort({ createdAt: -1 });
    return NextResponse.json({ employees });
}

// POST create
export async function POST(req) {
    const body = await req.json();
    const parsed = employeeSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
    }
    const emp = await Employee.create(parsed.data);
    return NextResponse.json(emp);
}

// PUT update
export async function PUT(req) {
    const body = await req.json();
    if (!body._id) return NextResponse.json({ error: "Missing _id" }, { status: 400 });

    const parsed = employeeSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
    }
    parsed.data.updatedAt = new Date();
    const emp = await Employee.findByIdAndUpdate(body._id, parsed.data, { new: true });
    return NextResponse.json(emp);
}

// DELETE
export async function DELETE(req) {
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
    await Employee.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
}
