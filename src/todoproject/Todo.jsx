import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Todo({ store, setStore }) {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  // const [store, setStore] = useState([]);

  const addtask = () => {
    const newtask = {
      id: Date.now(),
      task: task,
      description: description,
    };
    const updatedTasks = [...store, newtask];
    setStore(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTask("");
    setDescription("");
  };

  return (
    <div>
      <input
        type="text"
        value={task}
        placeholder="Enter Task"
        onChange={(e) => setTask(e.target.value)}
      ></input>
      <input
        type="text"
        value={description}
        placeholder="Enter Description"
        onChange={(e) => setDescription(e.target.value)}
      ></input>
      <button onClick={addtask}>Add</button>
      <p>{task}</p>
      {store.map((item) => (
        <p key={item.id}>
          <Link to={`/task/${item.id}`}>{item.task}</Link>
        </p>
      ))}
    </div>
  );
}

export default Todo;
