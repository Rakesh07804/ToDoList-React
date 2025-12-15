import styles from "./todoItem.module.css";

export default function TodoItem({ item, onCancel }) {
    const today = new Date().toISOString().split("T")[0];

    const isDueToday = item.date === today && !item.completed;
    const isScheduled = item.date > today && !item.completed;

    return (
        <div
            className={`${styles.todoItem}
            ${item.completed ? styles.completed : ""}
            ${isDueToday ? styles.dueToday : ""}
            ${isScheduled ? styles.scheduled : ""}`}
        >
            <div>
                <h4>{item.text}</h4>
                <small>📅 {item.date}</small>
            </div>

            <div className={styles.right}>
                {item.completed && <span className={styles.badge}>Completed</span>}
                {isDueToday && <span className={styles.badgeToday}>Due Today</span>}
                {isScheduled && <span className={styles.badgeScheduled}>Scheduled</span>}

                {!item.completed && (
                    <button onClick={() => onCancel(item.id)}>Cancel</button>
                )}
            </div>
        </div>
    );
}
