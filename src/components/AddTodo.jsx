import { useState } from "react"
import { useDispatch } from "react-redux";
import { addTodo } from "../fetures/todoSlice";

const AddTodo = () => {
    const [inputVal, setInputVal] = useState("");
    const dispatch = useDispatch();
    const add = () => {

        if (!inputVal.trim()) return;
        dispatch(addTodo(inputVal));
        setInputVal("");


    }
    return (
        <div className='w-full max-w-md mt-6'>
            <div className='flex items-center gap-2 bg-white shadow-lg rounded-xl p-3'>
                <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="✨ Add a new todo..."
                    className='flex-1 px-4 py-2 text-gray-700 outline-none rounded-lg border border-gray-200 focus:ring-green-400  focus:border-green-400 transition'
                />

                <button
                    className="bg-green-600 text-white px-5 py-2 rounded-lg font-semibold cursor-pointer
                     hover:bg-green-700 active:scale-95 transition duration-200"
                    onClick={add}
                >
                    Add
                </button>
            </div>
        </div>
    )
}

export default AddTodo