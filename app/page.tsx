import { useAuth } from '@/context/AuthContext';
import { collection, query, where, getDocs, addDoc, doc, deleteDoc, updateDoc, getFirestore, onSnapshot} from "firebase/firestore";
import { app } from '@/firebase';
import { useState, useEffect } from 'react';
import ToDoItem from './components/ToDoItem';

const db = getFirestore(app)


export default function Home() {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const q = query(collection(db, 'todos'), where("uid", "==", user?.uid));
    const unsubscribe = onSnapshot(q,(querySnapshot) => {
        const newData = querySnapshot.docs.map((doc) => ({...doc.data(), id: doc.id}))
        setTodos(newData)
        setLoading(false);
    })
    return () => unsubscribe()
  }, [user?.uid]);

  const addTodo = async () => {
      if (!newTodo) return;
      try {
          await addDoc(collection(db, 'todos'), {
              text: newTodo,
              completed: false,
              uid: user?.uid,
          });
          setNewTodo('');
      } catch (error) {
          console.error("Error adding todo:", error);
      }
  };

  const toggleComplete = async (id, completed) => {
      const todoRef = doc(db, 'todos', id);
      await updateDoc(todoRef, { completed });
  };

  const deleteTodo = async (id) => {
      const todoRef = doc(db, 'todos', id);
      await deleteDoc(todoRef);
  };
  

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return (
      <div>
        <p>Please Log in</p>
      </div>
    )
  }
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Todo App</h1>
      <div className="flex mb-4">
        <input
          type="text"
          className="border border-gray-300 rounded px-3 py-2 mr-2 flex-grow"
          placeholder="Add todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={addTodo}
        >
          Add
        </button>
      </div>
      <input
        type="text"
        className="border border-gray-300 rounded px-3 py-2 mb-4"
        placeholder="Search todos"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filteredTodos.map((todo) => (
          <ToDoItem
            key={todo.id}
            todo={todo}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
          />
        ))}
      </ul>
      <button onClick={logout}>Logout</button>
    </div>
  );
}