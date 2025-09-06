import { useState } from "react";
import { createShipment } from "./lib/api";

function App() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Processing...");

    try {
      const response = await createShipment(orderId);
      setStatus("✅ Shipment created: " + JSON.stringify(response));
    } catch (err) {
      setStatus("❌ Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Noon Shipment Creator</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required
        />
        <button type="submit">Create Shipment</button>
      </form>
      <p>{status}</p>
    </div>
  );
}

export default App;