import SignUpForm from "@/components/forms/SignUpForm";

export default function SignUpPage() {
  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">Create Account</h1>
      <SignUpForm />
    </div>
  );
}
