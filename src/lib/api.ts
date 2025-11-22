export const API_BASE_URL = "http://127.0.0.1:8000"; // FastAPI ka local URL

export async function generateContent(userInput: string) {
  const response = await fetch(`${API_BASE_URL}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_input: userInput }),
  });

  if (!response.ok) throw new Error("Failed to get response from agent");
  return response.json();
}