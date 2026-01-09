import { useState } from "react";
import api from "../api/axios";

const BasicDetails = ({ onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await api.post("/students", form);
    onSuccess(res.data.student_id);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Basic Details</h3>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
        required
      />

      <button type="submit">Save & Next</button>
    </form>
  );
};

export default BasicDetails;
