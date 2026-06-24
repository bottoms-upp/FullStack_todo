import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import StatsBar from "./components/StatsBar";
import FilterBar from "./components/FilterBar";

function app() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = (text, priority) => {

    const newToDo = {
      id: Date.now(),
      text,
      priority,
      completed: false,
    };


    setTodos([...todos, newToDo]);
  };
  const deleteToDo = (id) =>{
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  const toggleToDo = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id == id) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        } else {
          return todo;
        }

      })
    );
  };







}
