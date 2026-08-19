function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-3xl">🌍</span>

          <h1 className="text-2xl font-bold text-green-700">
            Carbon Forecaster
          </h1>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-8">

          <a href="#" className="hover:text-green-600 transition">
            Home
          </a>

          <a href="#" className="hover:text-green-600 transition">
            Features
          </a>

          <a href="#" className="hover:text-green-600 transition">
            Dashboard
          </a>

          <a href="#" className="hover:text-green-600 transition">
            About
          </a>

        </div>

        {/* Login Button */}
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
          Login
        </button>

      </div>
    </nav>
  );
}

export default Navbar;