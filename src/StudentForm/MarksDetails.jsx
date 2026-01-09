import { useState } from "react";
import api from "../api/axios";

const MarksDetails = ({ studentId, onSuccess }) => {
  const [marks, setMarks] = useState({
    maths: "",
    science: "",
    english: "",
  });

  const handleChange = (e) => {
    setMarks({ ...marks, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const total =
      Number(marks.maths) + Number(marks.science) + Number(marks.english);

    await api.post(`/students/${studentId}/marks`, {
      ...marks,
      total,
    });

    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Marks Details</h3>

      <input
        type="number"
        name="maths"
        placeholder="Maths"
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="science"
        placeholder="Science"
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="english"
        placeholder="English"
        onChange={handleChange}
        required
      />

      <button type="submit">Save & Next</button>
    </form>
  );
};

export default MarksDetails;
