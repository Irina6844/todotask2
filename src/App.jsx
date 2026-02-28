import { useState } from "react";
import Todoform from "./components/Todoform/Todoform";
import TodoList from "./components/TodoList/Todolist";
import "./App.css";

function App() {
  const [text, setText] = useState('');
  const [todoes, setTodoes] = useState([]);
  const [error, setError] = useState('');

  const handleChangeText = (e) => {
    setText(e.target.value);
  };
  


  
  const addTodo = () => {
    if (!text.trim()) {
      setError("Դաշտը չի կարող դատարկ լինել")
      return
    } else {
      setTodoes((prev) => {
        return [...prev, { id: Date.now(), title: text, isDone: false }];
      });
    }
    setText("");
    setError("")
  };

  const handleRemove = (id) => {
    setTodoes(todoes.filter((todo) => todo.id !== id));
  };

  const handelChangeIsDone = (id) => {

    setTodoes(
      todoes.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            isDone: !todo.isDone,
          };
        } else {
          return todo;
        }
      })
    );
  };

  return (
    <>
      <div className="wrapper">
        <div className="container">
          <Todoform
            text={text}
            handleChangeText={handleChangeText}
            addTodo={addTodo}
            error={error}
          />

          <TodoList
            todoes={todoes}
            handelChangeIsDone={handelChangeIsDone}
            handleRemove={handleRemove}
          />
        </div>
      </div>
    </>
  );
}

export default App;
