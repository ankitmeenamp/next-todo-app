"use client";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser } from "../actions/userActions";
import { registerSchema } from "../../lib/schema/userSchema";
import z from "zod";

export default function Register() {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(registerUser, {})

  const [name, setName] = useState('ankit')
  const [email, setEmail]= useState("procodrr@gamail.com")
  const [password, setPassword] = useState("1234abCD");

  const [errors, setErrors] = useState({})

  useEffect(()=>{
    if(state.success){
      router.push("/login")
    }else{
      setErrors(state.errors);
    }
  },[state])
  

  const handleFromAction = async ()=>{

    const {success, data, error} =  registerSchema.safeParse({
      name,
      email,
      password,
    }); 

    if(!success){
      console.log(z.flattenError(error).fieldErrors);
      return setErrors(z.flattenError(error).fieldErrors);     
    }
    

      setErrors({});
      return formAction(data);
 
  }
 
  return (
    <div className="min-h-screen bg-[#111827] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-blue-500 mb-8">
          Todo App
        </h1>

        <div className="bg-transparent">
          <h2 className="text-2xl font-semibold text-white mb-6">
            Register
          </h2>

          <form action={handleFromAction} className="space-y-5" noValidate>
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="ProCodrr"
                value={name}
                required
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 text-white outline-none focus:border-blue-500"
              />
              <p className="text-xs text-red-500 -mb-3">{errors?.name}</p>
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="procodrr@gmail.com"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 text-white outline-none focus:border-blue-500"
              />
              <p className="text-xs text-red-500 -mb-3">{errors?.email}</p>
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="******"
                value={password}
                required
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-600 text-white outline-none focus:border-blue-500"
              />
              <p className="text-xs text-red-500 -mb-3">{errors?.password}</p>
            </div>
          
            <button
              type="submit"
              className="w-full py-2 rounded-md bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition"
              disabled={isPending}
            >
              Register
            </button>
        
            <p className="text-center text-sm text-gray-400 mt-4">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-500 hover:text-blue-400 font-medium"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}