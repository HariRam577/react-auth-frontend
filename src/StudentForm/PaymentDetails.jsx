import { useState } from "react";
import api from "../api/axios";

const PaymentDetails = ({ studentId }) => {
  const [payment, setPayment] = useState({
    amount: "",
    status: "paid",
  });

  const handleChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post(`/students/${studentId}/payment`, payment);
    alert("Student process completed");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Payment Details</h3>

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        onChange={handleChange}
        required
      />

      <select name="status" onChange={handleChange}>
        <option value="paid">Paid</option>
        <option value="pending">Pending</option>
      </select>

      <button type="submit">Finish</button>
    </form>
  );
};

export default PaymentDetails;
