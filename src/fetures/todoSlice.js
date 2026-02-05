import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: JSON.parse(localStorage.getItem("todos")) || [],
}
export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo);
            localStorage.setItem("todos", JSON.stringify(state.todos));
            console.log(todo);
        },
        removeTodo: (state, action) => {
            console.log(action.payload);
            state.todos = state.todos.filter((prevTodo) => prevTodo.id !== action.payload)
            localStorage.setItem("todos", JSON.stringify(state.todos));
        },
        updateTodo: (state, action) => {
            const { id, text } = action.payload;
            const todo = state.todos.find((todo) => todo.id === id);
            if (todo) {
                todo.text = text;
            }
            localStorage.setItem("todos", JSON.stringify(state.todos));
            console.log(action.payload)
        }

    }
});

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer