import React from 'react';

interface ToDoItemProps {
  todo: {
    id: string;
    text: string;
    completed: boolean;
  };
  toggleComplete: (id: string, completed: boolean) => void;
  deleteTodo: (id: string) => void;
}


const ToDoItem: React.FC<ToDoItemProps> = ({ todo, toggleComplete, deleteTodo }) => {
  return (
    <li className="flex items-center mb-2">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id, !todo.completed)}
        className="mr-2"
      />
      <span className={todo.completed ? 'line-through' : ''}>{todo.text}</span>
      <button
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded ml-2"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </li>
  );
};

export default ToDoItem;