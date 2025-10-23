import React, { useEffect, useState } from "react";
import TodoItem from "./components/todoItem";

const App = () => {
  const [todos, setTodos] = useState(["hello", "hey"]);
  const [input, setInput] = useState([]);

  const handleInput = (e) => {
    setInput(e.target.value);
  };

  const handleClick = (e) => {
    e.preventDefault();
    setTodos([...todos, input]);
    setInput("");
  };

  const handleDelete = (index)=>{
    setTodos(todos.filter((todo,i)=>i !== index));
  }

  useEffect(() => {
    console.log(todos);
  }, [todos]);

  return (
    <div className="h-screen w-screen flex justify-start items-center flex-col bg-gray-300 ">
      <h1 className="text-3xl  mt-8 font-extrabold">TODO APP</h1>
      <div className="w-full mt-4 flex flex-col  items-center">
        <div className="flex flex-col bg-gray-200  items-center w-3/4 rounded-xl">
          <div className="my-5 bg-gray-50 drop-shadow-xl rounded-xl px-4 py-2 w-10/12">
            <div className="my-5">
              <input
                placeholder="Enter the todo item"
                onChange={handleInput}
                value={input}
                className="border border-gray-400 p-2 rounded-2xl w-full"
                type="text"
              />
            </div>
            <div className="my-5">
              <button
                onClick={handleClick}
                className="bg-green-600 w-full rounded-xl py-2 text-lg text-white cursor-pointer hover:bg-green-700 "
              >
                Add Todo
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-gray-200 rounded-xl py-5 w-3/4">
          <div className="px-8 drop-shadow-xl">
            {todos[0]
              ? todos.map((todo, i) => <TodoItem key={i} onDelete={()=>handleDelete(i)} text={todo} />)
              : "There are no any todos..."}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default App;
