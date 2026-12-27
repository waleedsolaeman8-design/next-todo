"use client";

import { useState, useEffect } from "react";
import styles from "./TodoList.module.css";
export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, loaded]);

  function addTodo() {
    if (text.trim() === "") return;
    const newTodo = { id: Date.now(), text: text, done: false };
    setTodos([...todos, newTodo]);
    setText("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

    return (
    <div className={styles.container}>
      <div className={styles.form}>
        <input
          className={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="اكتب مهمة..."
        />
        <button className={styles.addButton} onClick={addTodo}>أضف</button>
      </div>
      <ul className={styles.list}>
        {todos.map((todo) => (
          <li key={todo.id} className={styles.item}>
            <span
              onClick={() => toggleTodo(todo.id)}
              className={`${styles.text} ${todo.done ? styles.done : ""}`}
            >
              {todo.text}
            </span>
            <button className={styles.deleteButton} onClick={() => deleteTodo(todo.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );}