const Todo = ({ todo, onDelete }) => {

    const handleClick = () => {
        console.log("I have been clicked my id is: ", todo.id);
        onDelete(todo.id)
        
    }

    return (
        <li>
            {todo.title} 
            <button onClick={handleClick}>X</button>
        </li>
    )
}

export default Todo;