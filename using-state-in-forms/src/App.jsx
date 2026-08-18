import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  return (
    <div className="container">
      <h1>Feedback Form</h1>

      <form>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Feedback:</label>
        <textarea
          name="feedback"
          value={formData.feedback}
          onChange={handleChange}
          maxLength="200"
        ></textarea>

        <p>{formData.feedback.length}/200 characters</p>

        <button
          type="submit"
          disabled={!formData.name || !formData.email || !formData.feedback}
        >
          Submit
        </button>
      </form>

      <h2>Live Preview</h2>

      <p>Name: {formData.name}</p>
      <p>Email: {formData.email}</p>
      <p>Feedback: {formData.feedback}</p>
    </div>
  );
}

export default App;