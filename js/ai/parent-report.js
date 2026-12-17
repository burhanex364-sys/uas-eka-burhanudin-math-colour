export async function requestParentReport(observation) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ observation }),
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Catatan AI belum bisa dibuat.");
  }
  return result.reply;
}
