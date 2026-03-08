import React from 'react';
import BookList from './components/BookList';
import BorrowedBooks from './components/BorrowedBooks';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>📚 Библиотека</h1>
        <p className="subtitle">Онлайн каталог книг</p>
      </header>
      
      <main>
        <BookList />
        <BorrowedBooks />
      </main>
      
      <footer className="app-footer">
        <p>© 2024 Библиотека. Все права защищены.</p>
      </footer>
    </div>
  );
}

export default App;