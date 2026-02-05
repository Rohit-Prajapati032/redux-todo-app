import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { updateTodo, removeTodo } from "../fetures/todoSlice";

const TodoList = () => {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");

    const startEdit = (todo) => {
        setEditId(todo.id);
        setEditText(todo.text);
    };

    const saveEdit = (id) => {
        if (!editText.trim()) return;

        dispatch(updateTodo({ id, text: editText }));
        setEditId(null);
        setEditText("");
    };

    return (
        <div className="space-y-3 mt-4">
            {todos.length === 0 && (
                <p className="text-center text-sm text-gray-500 mt-6">
                    You’re all caught up! 🎉
                    Add a new task to get started.
                </p>
            )}

            {todos.map((todo) => (
                <div
                    key={todo.id}
                    className="flex justify-between items-center bg-white p-3 rounded-xl shadow"
                >
                    {/* LEFT */}
                    {editId === todo.id ? (
                        <input
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="border px-2 py-1 rounded w-full mr-2"
                        />
                    ) : (
                        <span>{todo.text}</span>
                    )}

                    {/* RIGHT */}
                    <div className="flex gap-2 ml-3">
                        {editId === todo.id ? (
                            <>
                                <button
                                    onClick={() => saveEdit(todo.id)}
                                    className="text-green-600 font-bold"
                                >
                                    ✔
                                </button>
                                <button
                                    onClick={() => setEditId(null)}
                                    className="text-gray-500 font-bold"
                                >
                                    ✕
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => startEdit(todo)}
                                    className="text-blue-500 font-bold"
                                >
                                    ✎
                                </button>
                                <button
                                    onClick={() => dispatch(removeTodo(todo.id))}
                                    className="text-red-500 font-bold"
                                >
                                    ✕
                                </button>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TodoList;
