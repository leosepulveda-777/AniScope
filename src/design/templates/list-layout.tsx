interface ListLayoutProps {
  header: React.ReactNode
  children: React.ReactNode
}

export function ListLayout({ header, children }: ListLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-xl font-bold text-gray-900">AniScope</h1>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="mb-4">{header}</div>
        {children}
      </main>
    </div>
  )
}
