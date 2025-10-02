import React from "react";
import Todo from "./Todo";

const Todos = ({ todos, onDelete }) => {

    // console.log(props.todos);
    
    
    
    return (
        <>
            <h2>My Todos</h2>
            <ul>
                {/* DRY - do not repeat yourself */}
                {todos.map((todo) => <Todo key={todo.id} todo={todo} onDelete={onDelete} />)}

            </ul>
        </>
    );
}

export default Todos;