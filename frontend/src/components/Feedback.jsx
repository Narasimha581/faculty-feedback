import React, { useState, useEffect } from "react";

const ratings = [
  { label: "Excellent", color: "bg-green-500" },
  { label: "Good", color: "bg-green-400" },
  { label: "Average", color: "bg-yellow-400" },
  { label: "Poor", color: "bg-orange-400" },
  { label: "Very Poor", color: "bg-red-500" },
];

const Feedback = () => {
  const [subjects, setSubjects] = useState([]);
  const [feedbackData, setFeedbackData] = useState([]);

  // Fetch subjects from backend
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/subjects");
        const data = await res.json();
        setSubjects(data);
        // Initialize feedback data array
        setFeedbackData(
          data.map(() => ({ faculty: "", rating: "", feedback: "" }))
        );
      } catch (err) {
        console.error("Error fetching subjects:", err);
      }
    };

    fetchSubjects();
  }, []);

  const handleChange = (index, field, value) => {
    const newData = [...feedbackData];
    newData[index][field] = value;
    setFeedbackData(newData);
  };



  const handleSubmit = async (e) => {
  e.preventDefault();

  // Hardcoded or acquire studentId from user input or some app state
  const studentId = "some-student-id"; // Update this with actual student ID

  try {
    const res = await fetch("http://localhost:5000/api/feedback/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentId, // add studentId here
        feedbackData: feedbackData.map((item, i) => ({
          ...item,
          subject: subjects[i].name,
        })),
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Error submitting feedback");
      return;
    }

    alert("Feedback submitted successfully!");
  } catch (err) {
    console.error(err);
    alert("Server error. Try again later.");
  }
};


  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6 text-blue-800">
        RGM COLLEGE - Multi-Subject Feedback
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow space-y-4"
          >
            <h2 className="text-lg font-semibold">{subject.name}</h2>

            {/* Faculty Selection */}
            <div className="space-y-2">
              {subject.faculties.map((faculty, i) => (
                <label
                  key={i}
                  className="flex items-center space-x-2 bg-gray-200 px-3 py-2 rounded hover:bg-gray-300 cursor-pointer"
                >
                  <input
                    type="radio"
                    name={`faculty-${index}`}
                    value={faculty}
                    checked={feedbackData[index]?.faculty === faculty}
                    onChange={() => handleChange(index, "faculty", faculty)}
                  />
                  <span>{faculty}</span>
                </label>
              ))}
            </div>

            {/* Rating Selection */}
            <div className="flex items-center space-x-2">
              {ratings.map((r, i) => (
                <label
                  key={i}
                  className={`flex items-center px-3 py-1 rounded text-white cursor-pointer ${r.color}`}
                >
                  <input
                    type="radio"
                    name={`rating-${index}`}
                    value={r.label}
                    checked={feedbackData[index]?.rating === r.label}
                    onChange={() => handleChange(index, "rating", r.label)}
                    className="mr-1"
                  />
                  {r.label}
                </label>
              ))}
            </div>

            {/* Feedback Textarea */}
            <textarea
              placeholder={`Your feedback for ${subject.name}...`}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              rows="3"
              value={feedbackData[index]?.feedback}
              onChange={(e) => handleChange(index, "feedback", e.target.value)}
            ></textarea>
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition"
        >
          Submit All Feedback
        </button>
      </form>
    </div>
  );
};

export default Feedback;
