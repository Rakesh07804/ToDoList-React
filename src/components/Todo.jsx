import { useState } from "react";
import TodoItem from "./TodoItem";
import styles from "./todo.module.css";

export default function Todo() {
    const [task, setTask] = useState("");
    const [date, setDate] = useState("");
    const [todos, setTodos] = useState([]);

    function handleSubmit(e) {
        e.preventDefault();
        if (!task || !date) return;

        setTodos([
            ...todos,
            {
                id: Date.now(),
                text: task,
                date,
                completed: false
            }
        ]);

        setTask("");
        setDate("");
    }

    function markCompleted(id) {
        setTodos(
            todos.map(todo =>
                todo.id === id
                    ? { ...todo, completed: true }
                    : todo
            )
        );
    }

    return (
        <div className={styles.todoContainer}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter task..."
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <button type="submit">Add</button>
            </form>

            <div className={styles.todoList}>
                {todos.length === 0 && (
                    <p className={styles.empty}>No tasks scheduled 📅</p>
                )}

                {todos.map(item => (
                    <TodoItem
                        key={item.id}
                        item={item}
                        onCancel={markCompleted}
                    />
                ))}
            </div>
        </div>
    );
}
