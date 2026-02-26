import { useState } from "react";

function FeedbackForm() {
  const [feedback, setFeedback] = useState({
    name: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Feedback Data:", feedback);
    // POST
    await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedback)
    });
    // PATCH
    await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: feedback.message })
    });
  };

  return (
    <section className="max-w-md mx-auto mt-10 bg-blue-100 p-6 rounded-lg shadow-md">
      
      <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">
        Give Feedback
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <input
          type="text"
          placeholder="Name"
          value={feedback.name}
          onChange={(e) =>
            setFeedback({ ...feedback, name: e.target.value })
          }
          required
          className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <textarea
          placeholder="Your Message"
          value={feedback.message}
          onChange={(e) =>
            setFeedback({ ...feedback, message: e.target.value })
          }
          required
          className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        <button
          type="submit"
          className="bg-blue-300 text-blue-900 py-2 rounded hover:bg-blue-400"
        >
          Submit Feedback
        </button>

      </form>
    </section>
  );
}

export default FeedbackForm;

