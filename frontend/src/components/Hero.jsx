function Hero() {
  return (
    <section className="bg-green-50 py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center">

        <div className="md:w-1/2">
          <h1 className="text-6xl font-bold text-gray-900">
            Predict Your <span className="text-green-600">Carbon Footprint</span> Using AI
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            Analyze your daily activities and receive AI-powered sustainability recommendations.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
              Get Started
            </button>

            <button className="border border-green-600 text-green-600 px-6 py-3 rounded-lg">
              Learn More
            </button>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <div className="w-72 h-72 rounded-full bg-green-100 flex items-center justify-center text-8xl">
            🌍
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;