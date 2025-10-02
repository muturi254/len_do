import { useEffect, useState } from 'react';
import './App.css'
import Form from './components/Form'
import Todos from './components/Todos'
// import { TODOS } from './data/data';

function App() {

  const [todos, setTodos] =  useState(null);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    const fetchData = () => {
      return fetch("http://localhost:3001/todos").then(resp => resp.json()).then(data => {
        setTodos(data);
        setLoading(false)
      })
    }

    fetchData();
    
    console.log("hello");
    
  }, [])
  
  const handleDelete = (id) => {
    console.log(id);
    let updatedTodo = todos.filter(todo => id != todo.id)

    console.log(updatedTodo);
    setTodos(updatedTodo)

    fetch(`http://localhost:3001/todos/${id}`, {
      method: "DELETE",
    }).then(resp => resp.json()).then(data => console.log(data, "deleted")
    )

  }



  const handleClick = () => {
    console.log("I am clicked");
    setCount(count+1)
  }

  if (loading) {
    return <p>Loaading......</p>
  }
  
  

  return (
    <>
      <Form />
      <Todos todos={todos} onDelete={handleDelete} />
      <button onClick={handleClick}>Click me</button>
      <p>{count}</p>
    </>
  )
}

export default App
