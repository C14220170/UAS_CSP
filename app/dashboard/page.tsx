import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { signOut } from '@/actions/auth'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    redirect('/login')
  }

  const { data: announcements, error: dbError } = await supabase
    .from('announcements')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-lg shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Employee Dashboard</h1>
            <p className="text-gray-500">Welcome back, <span className="font-semibold text-blue-600">{user.email}</span></p>
          </div>
          
          <form action={signOut}>
            <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">
              Logout
            </button>
          </form>
        </div>

        <h2 className="text-xl font-semibold mb-4 text-gray-700">Pengumuman Terbaru</h2>
        
        {dbError && <p className="text-red-500">Gagal mengambil data pengumuman.</p>}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {announcements?.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition">
              <h3 className="font-bold text-lg text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.content}</p>
              <div className="mt-4 text-xs text-gray-400">
                {new Date(item.created_at).toLocaleDateString('id-ID', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          ))}
          
          {announcements?.length === 0 && (
            <p className="text-gray-500 italic">Belum ada pengumuman.</p>
          )}
        </div>

      </div>
    </div>
  )
}