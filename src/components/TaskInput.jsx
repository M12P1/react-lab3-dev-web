import { useState } from "react"

export const TaskInput = ({ onAddTask }) => {
    const [value, setValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (value.trim()) {
            onAddTask(value);
            setValue("");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Add a new task..."
            />
            <button type="submit">Ajouter</button>
        </form>
    );
}