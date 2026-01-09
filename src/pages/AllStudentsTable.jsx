import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

const AllStudentsTable = () => {
  const fetchStudents = async () => {
    const res = await api.get("/students/full-details");
    return res.data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["students-full"],
    queryFn: fetchStudents,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading students</p>;

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Maths</th>
          <th>Science</th>
          <th>English</th>
          <th>Total</th>
          <th>Payment</th>
        </tr>
      </thead>

      <tbody>
        {data.map((student) => {
          const marks = student.marks?.[0]; // safe access

          return (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>

              <td>{marks ? marks.maths : "-"}</td>
              <td>{marks ? marks.science : "-"}</td>
              <td>{marks ? marks.english : "-"}</td>
              <td>{marks ? marks.total : "-"}</td>

              <td>
                {student.payment
                  ? `${student.payment.amount} (${student.payment.payment_status})`
                  : "Not Paid"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default AllStudentsTable;
