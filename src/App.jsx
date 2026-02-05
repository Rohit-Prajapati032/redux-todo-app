import React from 'react'
import AddTodo from './components/addTodo'
import TodoList from './components/TodoList'

const App = () => {
  return (
    <>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Redux Toolkit With Todo App
        </h1>

        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-4">
          <AddTodo />
          <TodoList />
        </div>

      </div>


    </>
  )
}

export default App