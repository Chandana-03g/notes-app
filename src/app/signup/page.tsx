"use client";

import { useState } from "react";
import { AuthLayout } from "../components/AuthLayout";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";



export default function AuthPage() {
  // which form is active
  const [mode, setMode] = useState<"login" | "signup">("login");
const router = useRouter();

  // form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // visible message on screen
  const [message, setMessage] = useState("");

 
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setMessage("");

  //  FRONTEND VALIDATION 
  if (!email || !password || (mode === "signup" && !name)) {
    setMessage("Please fill all required fields");
    return;
  }

  // ================= SIGNUP =================
  if (mode === "signup") {
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error || "Signup failed");
      return;
    }

    const loginRes = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (loginRes?.error) {
      setMessage("Account created, but login failed");
      return;
    }

    router.push("/notes");
  }

  // ================= LOGIN =================
  else {
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setMessage("Invalid email or password");
    } else {
      router.push("/notes");
    }
  }
};




  return (
    <AuthLayout>
     <div className="min-h-screen flex items-center justify-center  bg-white">
    <div
  className={`w-[360px] shadow-lg rounded-lg border border-gray-300 p-6 transition ${
    message
      ? "animate-[shake_0.3s_ease-in-out]"
      : ""
  }`}
>

        <h1 className="text-2xl font-semibold text-gray-950  text-center mb-4">
          {mode === "login" ? "Login" : "Create Account"}
        </h1>

      {message && (
  <p className="text-sm text-center mb-3 text-red-600">
    {message}
  </p>
)}


        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <>
               <input
            className="w-full   text-gray-950 rounded-lg border border-gray-300 px-3 py-2"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
              <br /><br />
            </>
          )}

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
           className="w-full  text-gray-950 rounded-md border border-gray-300 px-3 py-2"
          />
          <br /><br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full text-gray-950 rounded-md border border-gray-300  px-3 py-2"
          />
          <br /><br />

          <button
            type="submit"
             className="w-full rounded-lg bg-amber-500 py-2 text-white hover:bg-amber-600 transition"
          >
            {mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        <br />

        <button
  onClick={()=> signIn("google")}
         className="mt-3 w-full rounded-lg border border-amber-500 py-2 text-gray-950 hover:bg-amber-50 transition "
        >
          Continue with Google 
        </button>

        <p className="mt-4 text-center text-gray-950  text-sm">
          {mode === "login" ? (
            <>
              Don’t have an account?{" "}
              <button
              className="cursor-pointer text-amber-500 hover:underline"
                onClick={() => {
                  setMode("signup");
                  setMessage("");
                }}
              >
                Signup
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
              className="cursor-pointer text-amber-600 hover:underline"
                onClick={() => {
                  setMode("login");
                  setMessage("");
                }}
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
    </AuthLayout>
  );
}
