import { useState } from "react";

function App() {
  const [provider, setProvider] = useState("AWS");
  const [storage, setStorage] = useState(50);
  const [compute, setCompute] = useState(10);
  const [cost, setCost] = useState(null);

  // Basic pricing model (per GB storage, per compute hour)
  const pricing = {
    AWS: { storage: 0.025, compute: 0.1 }, // Example: $0.025/GB, $0.10/hour
    Azure: { storage: 0.02, compute: 0.12 },
    "Google Cloud": { storage: 0.023, compute: 0.09 },
  };

  const handleEstimate = (e) => {
    e.preventDefault();
    const selected = pricing[provider];
    const total =
      storage * selected.storage + compute * selected.compute;
    setCost(total.toFixed(2)); // round to 2 decimals
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        maxWidth: "500px",
        margin: "auto",
      }}
    >
      <h1>☁️ Cloud Quote</h1>
      <p>Estimate your cloud costs in seconds.</p>

      <form
        onSubmit={handleEstimate}
        style={{
          display: "grid",
          gap: "10px",
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <label>
          Cloud Provider:
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
          >
            <option>AWS</option>
            <option>Azure</option>
            <option>Google Cloud</option>
          </select>
        </label>

        <label>
          Storage (GB):
          <input
            type="number"
            value={storage}
            onChange={(e) => setStorage(e.target.value)}
          />
        </label>

        <label>
          Compute (hours):
          <input
            type="number"
            value={compute}
            onChange={(e) => setCompute(e.target.value)}
          />
        </label>

        <button
          type="submit"
          style={{
            padding: "10px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Estimate
        </button>
      </form>

      {cost && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#f0f9ff",
            border: "1px solid #bae6fd",
            borderRadius: "8px",
          }}
        >
          <h3>💰 Estimated Monthly Cost</h3>
          <p>
            {provider}: <strong>${cost}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
