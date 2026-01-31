import { useState } from 'react';
import './App.css'; // CodePen CSS'lerini yapıştırdığınız dosya

function App() {
  // Görevleri tutacak State
  const [todos, setTodos] = useState([
    { id: 1, text: "React Ödevini Yap", completed: false },
    { id: 2, text: "CodePen CSS'lerini ekle", completed: true }
  ]);

  // Yeni input değeri için State
  const [inputText, setInputText] = useState("");

  // Ekleme Fonksiyonu
  const addTodo = (e) => {
    e.preventDefault(); // Sayfa yenilenmesini engeller
    if (inputText.trim() === "") return; // Boş veri girişini engeller

    const newTodo = {
      id: Date.now(), // Benzersiz ID
      text: inputText,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInputText(""); // Input'u temizle
  };

  // Tamamlandı/Tamamlanmadı İşaretleme Fonksiyonu
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Silme Fonksiyonu
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    
    <div className="container"> 
      <h1>To-Do List</h1>
      
      {/* Form Alanı */}
      <form onSubmit={addTodo} className="todo-form">
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Yeni görev ekle..."
          className="todo-input" // CodePen'deki input class'ı
        />
        <button type="submit" className="todo-button">Ekle</button>
      </form>

      {/* Liste Alanı */}
      <div className="todo-list">
        <ul>
          {todos.map((todo) => (
            // Her bir todo elemanı
            <li key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
              {/* Görev Metni */}
              <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
              
              {/* Silme Butonu */}
              <button onClick={() => deleteTodo(todo.id)} className="trash-btn">
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;