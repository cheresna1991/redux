import React from 'react';
import { useSelector } from 'react-redux';
import { selectBorrowedBooks } from '../store/slices/bookSlice';
import './BorrowedBooks.css';

const BorrowedBooks = () => {
  const borrowedBooks = useSelector(selectBorrowedBooks);

  return (
    <div className="borrowed-books">
      <h2>Мои книги ({borrowedBooks.length})</h2>
      {borrowedBooks.length === 0 ? (
        <p className="no-books">У вас нет взятых книг</p>
      ) : (
        <ul className="borrowed-list">
          {borrowedBooks.map(book => (
            <li key={book.id} className="borrowed-item">
              <span className="book-title">{book.title}</span>
              <span className="book-author">{book.author}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BorrowedBooks;