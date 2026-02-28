import "./TodoList.css"

function TodoList ({todoes, handelChangeIsDone, handleRemove}) {
    return (
        <>
         {todoes.map((todo) => (
        <li key={todo.id} 
         className={`list ${todo.isDone? "checked" : ""}`} >
         
          <input
            type={"checkbox"}
            checked={todo.isDone}
            onChange={() => handelChangeIsDone(todo.id)
            
            }
          />
          <span>{todo.title}</span>
          <button onClick={() => handleRemove(todo.id)} className="closeButton">X</button>
        </li>
      ))}
        
        </>
    )
}

export default TodoList