import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <h2 className="text-4xl font-bold text-center text-gray-800">
          Why Choose Carbon Forecaster?
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-12">
          Smart AI-powered tools to help you understand and reduce your carbon footprint.
        </p>

        {/* Feature Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <FeatureCard
            icon="📊"
            title="Analyze"
            description="Track your daily activities and calculate your carbon footprint."
          />

          <FeatureCard
            icon="🤖"
            title="Predict"
            description="AI predicts your future carbon emissions based on your lifestyle."
          />

          <FeatureCard
            icon="🌱"
            title="Reduce"
            description="Receive personalized recommendations to reduce emissions."
          />

          <FeatureCard
            icon="📈"
            title="Monitor"
            description="Visualize your monthly progress with interactive charts."
          />

        </div>

      </div>

    </section>
  );
}

export default Features;