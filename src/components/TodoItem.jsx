import React from "react";

const TodoItem = ({ text, onDelete }) => {
  return (
    <div className="rounded-xl bg-gray-100 text-xl p-2 hover:bg-gray-500 hover:text-white cursor-pointer mb-3 ">
      <div className="flex justify-between px-4">
        <div>{text}</div>
        <div><button onClick={onDelete} className="bg-red-600 hover:bg-red-300 hover:text-red-600 px-3 text-lg rounded-lg cursor-pointer text-white">X</button></div>
      </div>
    </div>
  );
};

export default TodoItem;
