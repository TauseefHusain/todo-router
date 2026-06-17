import "./App.css";
import Todo from "./todoproject/Todo";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import TaskDetails from "./todoproject/Details";

function App() {
  const [store, setStore] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  console.log("app is work??", store);

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Todo store={store} setStore={setStore} />} />
        <Route path="/task/:id" element={<TaskDetails store={store} />} />
      </Routes>
    </div>
  );
}

export default App;
