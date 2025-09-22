import React, { useState } from "react";

const AddSubject = () => {
  const [subjectName, setSubjectName] = useState("");
  const [faculties, setFaculties] = useState([""]); // start with one faculty

  const handleFacultyChange = (index, value) => {
    const newFaculties = [...faculties];
    newFaculties[index] = value;
    setFaculties(newFaculties);
  };

  const addFacultyField = () => {
    setFaculties([...faculties, ""]);
  };

  const removeFacultyField = (index) => {
    const newFaculties = faculties.filter((_, i) => i !== index);
    setFaculties(newFaculties);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token"); // if admin login required

    try {
      const res = await fetch("http://localhost:5000/api/subjects/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` // optional if admin auth
        },
        body: JSON.stringify({
          name: subjectName,
          faculties: faculties.filter(f => f.trim() !== "")
        })
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Error adding subject");
        return;
      }

      alert("Subject added successfully!");
      setSubjectName("");
      setFaculties([""]);
    } catch (err) {
      console.error(err);
      alert("Server error. Try again later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Add New Subject</h2>

        <input
          type="text"
          placeholder="Subject Name"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        <h3 className="font-semibold mt-4">Faculties:</h3>
        {faculties.map((faculty, index) => (
          <div key={index} className="flex items-center space-x-2 mb-2">
            <input
              type="text"
              placeholder={`Faculty ${index + 1}`}
              value={faculty}
              onChange={(e) => handleFacultyChange(index, e.target.value)}
              className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <button
              type="button"
              onClick={() => removeFacultyField(index)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addFacultyField}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add Faculty
        </button>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 mt-4"
        >
          Submit Subject
        </button>
      </form>
    </div>
  );
};

export default AddSubject;
