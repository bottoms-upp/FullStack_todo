import { useState } from "react";

function TodoFrom({ addToDo }) {
    const [text, setText] = useState(" ");
    const [priority, setPriority] = useState("Low");

    const handleSubmit = () => {
        if (!text.trim()) {
            return;
        }
        addToDo(text, priority);
        setText(" ");
    };

    return (
        <div className="form">
            <input value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add task"
            />
            <select value={priority}
                onChange={(e) => setPriority(e.target.value)}>
                <option >Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>
            <button onClick={handleSubmit}>Add</button>
        </div>
    );
}

export default TodoFrom;