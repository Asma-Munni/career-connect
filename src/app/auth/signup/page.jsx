"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {Description, Label, Radio, RadioGroup} from "@heroui/react";
import { User, Mail, Lock, ArrowLeft, Eye, EyeOff } from "lucide-react";

function SignUpPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "seeker",
  });


  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";
  

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    const plan = formData.role === 'seeker' ? 'seeker_free' : 'recruiter_free';

    try {
      setLoading(true);

      const {data, error: authError } = await authClient.signUp.email({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        plan: plan,
        callbackUrl:"/auth/signin",
      });
console.log(formData)
      if (error) {
        setError(error.message || "Signup failed. Please try again.");
        return;
      }

      setSuccess("Account created successfully! Redirecting to sign in...");
      router.push(redirectTo);

     // setTimeout(() => {
      //  router.push("/auth/signin");
    //  }, 1500);
  
   } 
    catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-black px-6 py-12 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-md">
        <Link
          href="/auth/signin"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-cyan-400 transition"
        >
          <ArrowLeft size={16} />
          Back to Sign In
        </Link>

        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Create Account
          </p>

          <h1 className="text-3xl font-bold text-white">
            Join Career Connect
          </h1>

          <p className="mt-3 text-sm text-zinc-400">
            Create your account and start exploring better job opportunities.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-400">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 focus-within:border-cyan-500 transition">
              <User size={18} className="text-cyan-400" />
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 focus-within:border-cyan-500 transition">
              <Mail size={18} className="text-cyan-400" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
            </div>
          </div>

         <div>
  <label className="mb-2 block text-sm font-medium text-zinc-300">
    Password
  </label>
 

  <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 focus-within:border-cyan-500 transition">
    <Lock size={18} className="text-cyan-400" />

    <input
      type={showPassword ? "text" : "password"}
      name="password"
      placeholder="Minimum 8 characters"
      value={formData.password}
      onChange={handleChange}
      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="text-zinc-400 hover:text-cyan-400 transition"
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  </div>
</div>

 {/*Role selection */}
   <div className="flex flex-col gap-4 mb-5 ">
      <Label className="text-white">Role Selection :</Label>
      <RadioGroup value={formData.role} name="role" onChange = {value=> setFormData((prev) => ({ ...prev,
      role:value,
      })
    )} orientation="horizontal">
        <Radio value="seeker">
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          <Radio.Content>
            <Label className="text-white">Job Seeker</Label>
            
          </Radio.Content>
        </Radio>
        <Radio value="recruiter">
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          <Radio.Content>
            <Label className="text-white">Recruiter</Label>
            
          </Radio.Content>
        </Radio>
        
      </RadioGroup>
    </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-400">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
}

export default SignUpPage;