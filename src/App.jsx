import React, { useState } from "react";
import "./App.css";
import Input from "./Components/toDoInput";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faPen } from "@fortawesome/free-solid-svg-icons";

library.add(faTrash, faPen);

function App() {
  const [toDo, setToDo] = useState([]);
  const [filter, setFilter] = useState("all");

  const handleEdit = (id) => {
    setToDo(
      toDo.map((task) =>
        task.id === id ? { ...task, isEditing: true, draft: task.text } : task
      )
    );
  };

  const handleDraftChange = (id, value) => {
    setToDo(
      toDo.map((task) => (task.id === id ? { ...task, draft: value } : task))
    );
  };

  const handleSave = (id) => {
    setToDo(
      toDo.map((task) => {
        if (task.id !== id) return task;
        const draft = (task.draft ?? task.text).trim();
        return {
          ...task,
          text: draft === "" ? task.text : draft,
          draft: undefined,
          isEditing: false,
        };
      })
    );
  };

  const handleDelete = (id) => {
    setToDo(toDo.filter((task) => task.id !== id));
  };

  const handleCheckboxChange = (id) => {
    setToDo(
      toDo.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  const handleDeleteDone = () => {
    const updatedToDos = toDo.filter((task) => !task.completed);
    setToDo(updatedToDos);
  };
  const handleDeleteAll = () => {
    setToDo([]);
  };

  const filteredToDo = toDo.filter((task) => {
    if (filter === "done") return task.completed;
    if (filter === "todo") return !task.completed;
    return true;
  });

  return (
    <>
      <Input setToDo={setToDo} toDo={toDo} />
      <div className="toDo">
        <h2>ToDo List</h2>
        <button className="all" onClick={() => setFilter("all")}>
          All
        </button>
        <button className="done" onClick={() => setFilter("done")}>
          Done
        </button>
        <button className="todo" onClick={() => setFilter("todo")}>
          ToDo
        </button>
        <br />
        <br />

        <table className="table">
          <tbody>
            {filteredToDo.map((task) => (
              <tr key={task.id}>
                <td className="task-container">
                  {task.isEditing ? (
                    <>
                      <input
                        type="text"
                        value={task.draft ?? task.text}
                        onChange={(e) => handleDraftChange(task.id, e.target.value)}
                        onBlur={() => handleSave(task.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSave(task.id);
                        }}
                        className="inpEdit"
                      />
                      <button
                        onClick={() => handleSave(task.id)}
                        className="save"
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span
                        className="task-text"
                        style={{
                          textDecoration: task.completed
                            ? "line-through"
                            : "none",
                          color: task.completed
                            ? "rgb(164, 115, 115)"
                            : "initial",
                          textDecorationColor: task.completed
                            ? "rgb(233, 14, 14)"
                            : "initial",
                        }}
                      >
                        {task.text}
                      </span>
                      <div className="actions">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleCheckboxChange(task.id)}
                          className="checkbox"
                        />
                        <button
                          onClick={() => handleEdit(task.id)}
                          className="edit"
                        >
                          <span>
                            <FontAwesomeIcon
                              icon="fa-solid fa-pen"
                              style={{ color: "#31891f" }}
                            />
                          </span>
                        </button>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="delete"
                        >
                          <span>
                            <FontAwesomeIcon
                              icon={faTrash}
                              style={{ color: "rgb(205, 9, 9)" }}
                            />
                          </span>
                        </button>
                      </div>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={handleDeleteDone} className="deleteD">
          Delete Done Tasks
        </button>
        <button onClick={handleDeleteAll} className="deleteA">
          Delete All Tasks
        </button>
      </div>
    </>
  );
}

export default App;
