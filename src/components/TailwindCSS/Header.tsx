const TailwindHeader = () => {
  return (
    <header className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg mb-8">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Tailwind CSS Demo</h1>
          <div className="flex gap-4">
            <button className="px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 font-semibold">
              🏠 Home
            </button>
            <button className="px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 font-semibold">
              ℹ️ About Us
            </button>
            <button className="px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 font-semibold">
              📧 Contacts
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default TailwindHeader
