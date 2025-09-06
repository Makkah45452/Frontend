export async function createShipment(orderId) {
  const response = await fetch("https://noon-fbp-integration-project.onrender.com/api/noon", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderId }),
  });

  if (!response.ok) {
    throw new Error("Failed to create shipment");
  }
  return response.json();
}