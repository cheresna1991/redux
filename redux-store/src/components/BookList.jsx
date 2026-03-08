import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  selectFilteredBooks, 
  selectBooksLoading,
  fetchBooks,
  setSearchTerm,
  setSelectedGenre,
  selectGenres
} from '../store/slices/bookSlice';
import BookCard from './BookCard';
import './BookList.css';

const BookList = () => {
  const dispatch = useDispatch();
  const books = useSelector(selectFilteredBooks);
  const loading = useSelector(selectBooksLoading);
  const genres = useSelector(selectGenres);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleSearch = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleGenreChange = (e) => {
    dispatch(setSelectedGenre(e.target.value));
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Загрузка книг...</p>
      </div>
    );
  }

  return (
    <div className="book-list-container">
      <div className="filters">
        <input
          type="text"
          placeholder="Поиск по названию или автору..."
          onChange={handleSearch}
          className="search-input"
        />
        <select onChange={handleGenreChange} className="genre-select">
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>
      
      {books.length === 0 ? (
        <div className="no-books">
          <p>Книги не найдены</p>
        </div>
      ) : (
        <div className="books-grid">
          {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;