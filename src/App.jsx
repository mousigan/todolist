import './App.css';
import { useState } from "react";
import PropTypes from 'prop-types';
import Header from './assets/Header';

function InsertTask({ addTask, inputText, setInputText }) {

  function handleInputChange(event) {
    setInputText(event.target.value);
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="content-div">
      <label>Enter the Task</label>
      <input
        id="task-input"
        aria-label="task input field"
        value={inputText}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
      />

      <button aria-label="Add task" onClick={addTask}>
        + Add Task
      </button>
    </div>
  );
}

InsertTask.propTypes = {
  addTask: PropTypes.func.isRequired,
  inputText: PropTypes.string.isRequired,
  setInputText: PropTypes.func.isRequired,
};

function TaskList({ taskList, onComplete, onDelete }) {

   if (taskList.length === 0) {
    return <p className="yetAdded">No tasks added yet.</p>;
  }
  return (
    <>
      {taskList.map((item) => (
        <div className="content-list" key={item.id}>
          <h3>{item.task}</h3>
          <h3>{item.date}</h3>
          <h3>{item.status}</h3>

          <button className={item.status === "Completed" ? "completed" : "incomplete"}
            onClick={() => onComplete(item.id)}>
            {item.status === "Completed" ? "Completed" : "Complete"}
          </button>
          <button className="incomplete" onClick={() => onDelete(item.id)}>
            Delete
          </button>
        </div>
      ))}
    </>
  );
}

function App() {
  const [taskList, setTaskList] = useState([]);
  const [inputText, setInputText] = useState('');

  function addTask() {
    const trimmedInput = inputText.trim();
    if (!trimmedInput) return;

    setTaskList([
      ...taskList,
      {
        task: trimmedInput,
        date: new Date().toLocaleDateString(),
        status: "Pending",
        id: crypto.randomUUID()
      }
    ]);

    setInputText("");
  }

  const completeTask = (id) => {
    setTaskList(
      taskList.map(item =>
        item.id === id ? { ...item, status: 'Completed' } : item
      )
    );
  };

  const deleteTask = (id) => {
    setTaskList(taskList.filter(item => item.id !== id));
  };

  return (
    <>
      <Header />
      <InsertTask
        addTask={addTask}
        inputText={inputText}
        setInputText={setInputText}
      />

      <TaskList
        taskList={taskList}
        onComplete={completeTask}
        onDelete={deleteTask}
      />
    </>
  );
}

export default App;
