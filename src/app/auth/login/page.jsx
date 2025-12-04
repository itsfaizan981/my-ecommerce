import { NextResponse } from "next/server";
import User from "@/models/User";
import connectDB from "@/lib/mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST( req ) {
  await connectDB();
  const { email, password } = await req.json();

  const user = await User.findOne({ email });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 400 });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return NextResponse.json({ message: "Invalid password" }, { status: 400 });

  return NextResponse.json({ message: "Login successful" });
}
