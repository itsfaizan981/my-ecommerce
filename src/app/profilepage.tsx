import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@lib/mongoose.js";
import User from "@/models/User";

async function getUserProfile() {
  await connectDB();
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("name email");
    return user;
  } catch (err) {
    return null;
  }
}

export default async function ProfilePage() {
  const user = await getUserProfile();

  if (!user) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold">You must login first</h1>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Profile</h1>
      <div className="space-y-2">
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>
    </div>
  );
}
