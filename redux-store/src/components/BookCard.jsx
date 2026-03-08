import React from 'react';
import { useDispatch } from 'react-redux';
import { borrowBook, returnBook } from '../store/slices/bookSlice';
import './BookCard.css';

const BookCard = ({ book }) => {
  const dispatch = useDispatch();

  const handleBorrow = () => {
    if (book.available) {
      dispatch(borrowBook(book.id));
    } else {
      dispatch(returnBook(book.id));
    }
  };

  return (
    <div className="book-card">
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="year">{book.year} г.</p>
        <p className="genre">{book.genre}</p>
        <div className="rating">⭐ {book.rating}</div>
        <div className={`availability ${book.available ? 'available' : 'unavailable'}`}>
          {book.available ? 'Доступна' : 'Выдана'}
        </div>
        <button 
          className={`action-btn ${book.available ? 'borrow' : 'return'}`}
          onClick={handleBorrow}
        >
          {book.available ? 'Взять книгу' : 'Вернуть книгу'}
        </button>
      </div>
    </div>
  );
};

export default BookCard;