'use client'

import { useActionState } from 'react'
import { signup } from '@/actions/auth'
import Link from 'next/link'

export default function RegisterPage() {
  const [state, action, isPending] = useActionState(signup, null)

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow-md">
        <h2 className="text-2xl font-bold text-center">Register Karyawan</h2>
        
        <form action={action} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input name="email" type="email" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input name="password" type="password" required className="w-full p-2 border rounded mt-1" />
          </div>
          
          {state?.error && (
            <p className="text-red-500 text-sm text-center">{state.error}</p>
          )}

          <button 
            type="submit" 
            disabled={isPending}
            className="w-full py-2 px-4 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
          >
            {isPending ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="text-center text-sm">
          Sudah punya akun? <Link href="/login" className="text-blue-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  )
}