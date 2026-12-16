
import { useEffect, useState } from "react";

type SubmittedIdea = {
  id: number;
  title: string;
  category: string;
  description: string;
  materials: string;
  steps: string;
  status: "pending" | "approved" | "rejected";
};

export default function AdminIdeas() {
  const [ideas, setIdeas] = useState<SubmittedIdea[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("ecobloom-submissions");

    if (saved) {
      try {
        setIdeas(JSON.parse(saved));
      } catch {
        setIdeas([]);
      }
    }
  }, []);

  function updateStatus(
    id: number,
    status: "approved" | "rejected"
  ) {
    const updated = ideas.map((idea) =>
      idea.id === id ? { ...idea, status } : idea
    );

    setIdeas(updated);

    localStorage.setItem(
      "ecobloom-submissions",
      JSON.stringify(updated)
    );
  }

  return (
    <section style={{ padding: "40px" }}>
      <h2>🌱 EcoBloom — Idea Review</h2>

      {ideas.length === 0 ? (
        <p>No ideas submitted yet.</p>
      ) : (
        ideas.map((idea) => (
          <article
            key={idea.id}
            style={{
              padding: "20px",
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "12px",
            }}
          >
            <h3>{idea.title}</h3>
            <p><strong>Category:</strong> {idea.category}</p>
            <p><strong>Description:</strong> {idea.description}</p>
            <p><strong>Materials:</strong> {idea.materials}</p>
            <p><strong>Steps:</strong> {idea.steps}</p>
            <p><strong>Status:</strong> {idea.status}</p>

            {idea.status === "pending" && (
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => updateStatus(idea.id, "approved")}
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(idea.id, "rejected")}
                >
                  Reject
                </button>
              </div>
            )}
          </article>
        ))
      )}
    </section>
  );
}
