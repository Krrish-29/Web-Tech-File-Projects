// TodoList.jsx
import React, { useState } from 'react';

function TodoList() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");

    const addTask = () => {
        if (input) {
            setTasks([...tasks, input]);
            setInput("");
        }
    };

    return (
        <div style={{marginTop:"80px"}}>
            <input value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={addTask}>Add Task</button>
            <ul>
                {tasks.map((task, index) => <li key={index}>{task}</li>)}
            </ul>
        </div>
    );
}
export default TodoList;