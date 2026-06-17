import React from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Details({ store }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const tasks = store.length
    ? store
    : JSON.parse(localStorage.getItem("tasks")) || [];

  const selectedTask = tasks.find((task) => task.id.toString() === id);
  if (!selectedTask) return <h2>Not Found</h2>;
  return (
    <div>
      Details
      <h2>{selectedTask.description}</h2>
      <button onClick={() => navigate("/")}>Back</button>
    </div>
  );
}

export default Details;
