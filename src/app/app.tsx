import { Suspense } from 'react'
import { RouterProvider } from 'react-router-dom'
import { QueryProvider } from '@/core/providers/query-provider'
import { router } from '@/app/router'

export function App() {
  return (
    <QueryProvider>
      <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
        <RouterProvider router={router} />
      </Suspense>
    </QueryProvider>
  )
}
