import { useState } from "react";
import axios from "axios";
import DashboardChart from "./DashboardChart";

function Calculator() {
  const [travel, setTravel] = useState(20);
  const [electricity, setElectricity] = useState(150);
  const [food, setFood] = useState("Mixed");
  const [waste, setWaste] = useState(5);

  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [recommendation, setRecommendation] = useState("");
  const [level, setLevel] = useState("");
 
 

 const calculateFootprint = async () => {
  let total = 0;

  total += travel * 0.21;
  total += electricity * 0.5;
  total += waste * 1.5;

  if (food === "Vegetarian") total += 40;
  else if (food === "Mixed") total += 70;
  else total += 100;

  try {
    const response = await axios.post("http://127.0.0.1:5000/predict", {
      travel,
      electricity,
      food,
      waste,
    });

    total = Number(response.data.prediction);
    setResult(total.toFixed(2));

  } catch {
    console.log("Backend not available. Using manual calculation.");
    setResult(total.toFixed(2));
  }

  // Recommendation
  let advice = "";

  if (travel > 30)
    advice += "🚗 Use public transport or carpool.\n";

  if (electricity > 200)
    advice += "⚡ Reduce electricity usage.\n";

  if (food === "Non-Vegetarian")
    advice += "🥗 Try eating vegetarian meals more often.\n";

  if (waste > 10)
    advice += "♻️ Reduce waste and recycle more.\n";

  if (advice === "")
    advice = "🌱 Excellent! Your lifestyle is eco-friendly.";

  setRecommendation(advice);

  if (total < 100) {
    setLevel("🟢 Low Carbon Footprint");
  } else if (total < 200) {
    setLevel("🟡 Moderate Carbon Footprint");
  } else {
    setLevel("🔴 High Carbon Footprint");
  }

  setHistory((prev) => [
    ...prev,
    {
      date: `Day ${prev.length + 1}`,
      footprint: Number(total).toFixed(2),
      travel,
      electricity,
      food,
      waste,
    },
  ]);
};

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          Carbon Footprint Calculator
        </h2>

        <p className="text-center text-gray-600 mb-10">
          Enter your daily activities to estimate your carbon footprint.
        </p>

        <div className="space-y-6">

          <div>
            <label className="font-semibold">
              🚗 Travel Distance (km/day)
            </label>

            <input
              type="number"
              value={travel}
              onChange={(e) => setTravel(Number(e.target.value))}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div>
            <label className="font-semibold">
              ⚡ Electricity Usage (kWh/month)
            </label>

            <input
              type="number"
              value={electricity}
              onChange={(e) => setElectricity(Number(e.target.value))}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <div>
            <label className="font-semibold">
              🍔 Food Preference
            </label>

            <select
              value={food}
              onChange={(e) => setFood(e.target.value)}
              className="w-full border rounded-lg p-3 mt-2"
            >
              <option>Vegetarian</option>
              <option>Mixed</option>
              <option>Non-Vegetarian</option>
            </select>
          </div>

          <div>
            <label className="font-semibold">
              🗑 Waste Generated (kg/week)
            </label>

            <input
              type="number"
              value={waste}
              onChange={(e) => setWaste(Number(e.target.value))}
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <button
            onClick={calculateFootprint}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          >
            Calculate Footprint
          </button>

          {result && (
  <div className="mt-8 bg-green-100 rounded-xl p-6 text-center">
    <h3 className="text-2xl font-bold">
      Estimated Carbon Footprint
    </h3>

    <p className="text-4xl font-bold text-green-700 mt-3">
      {result} kg CO₂
    </p>
    <p className="text-xl font-semibold mt-3">
  {level}
</p>

    <div className="mt-6 text-left bg-white p-4 rounded-lg shadow">
      <h4 className="text-xl font-semibold mb-2">
        🌱 AI Recommendations
      </h4>

      <pre className="whitespace-pre-wrap text-gray-700">
        {recommendation}
      </pre>
    </div>
  </div>
)}
{history.length > 0 && (
  <div className="mt-10">
    <h3 className="text-2xl font-bold mb-4">
      📋 Carbon Footprint History
    </h3>

    <table className="w-full border border-gray-300">
      <thead className="bg-green-600 text-white">
        <tr>
          <th className="p-2">Travel</th>
          <th className="p-2">Electricity</th>
          <th className="p-2">Food</th>
          <th className="p-2">Waste</th>
          <th className="p-2">Footprint</th>
        </tr>
      </thead>

      <tbody>
        {history.map((item, index) => (
          <tr key={index} className="text-center border">
            <td className="p-2">{item.travel}</td>
            <td className="p-2">{item.electricity}</td>
            <td className="p-2">{item.food}</td>
            <td className="p-2">{item.waste}</td>
            <td className="p-2">{item.footprint} kg CO₂</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

        </div>
      </div>
      <DashboardChart history={history} />
    </section>
  );
}

export default Calculator;