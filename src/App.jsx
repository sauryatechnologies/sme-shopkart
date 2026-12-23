
function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="text-2xl font-bold tracking-tight">
            <span className="text-blue-600">SME</span> ShopKart
          </a>

          <span className="text-sm text-slate-500">
            Your shopping destination
          </span>
        </div>
      </header>

      <section className="mx-auto flex max-w-7xl flex-col items-center justify-center px-6 py-32 text-center">
        <span className="mb-4 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          Coming Soon
        </span>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Everything you need,
          <span className="block text-blue-600">all in one place.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Discover groceries, electronics, fashion, home essentials,
          and much more with SME ShopKart.
        </p>
      </section>
    </main>
  )
}

export default App
