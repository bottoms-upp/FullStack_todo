import todoitem from "./TodoItem";
function todolist({
    todos,
    deletetodo,
    toggletodo,

}) {
    return (
        <>
            {todos.map((todos) => (
                <todoitem
                    key={todo.id}
                    todo={todo}
                    deletetodo={deletetodo}
                    toggletodo={toggletodo}
                />
            ))}
        </>
    );
}
export default TodoList;