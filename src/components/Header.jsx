import styles from "./header.module.css";
export default function Header()
{
    return (
        <header className={styles.header}>
            <h1>ToDo List</h1>
            <p>Organize your tasks efficiently</p>
        </header>
    );
}