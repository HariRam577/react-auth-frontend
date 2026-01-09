import React from "react";
import api from "../api/axios";
import { useQuery } from "@tanstack/react-query";

const ViewallUser = () => {
  const fetchUsers = async () => {
    const response = await api.get("/userall");
    return response.data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["userall"],
    queryFn: fetchUsers,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching users</p>;

  return (
    <div>
      <ul>
        {data.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ViewallUser;
