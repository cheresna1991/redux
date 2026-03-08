import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Начальные данные книг
const initialBooks = [
  { 
    id: 1, 
    title: 'Война и мир', 
    author: 'Лев Толстой', 
    year: 1869, 
    genre: 'Роман',
    available: true,
    rating: 4.8,
    image: 'https://m.media-amazon.com/images/I/71wXZB-VtBL.jpg'
  },
  { 
    id: 2, 
    title: 'Преступление и наказание', 
    author: 'Федор Достоевский', 
    year: 1866, 
    genre: 'Роман',
    available: true,
    rating: 4.7,
    image: 'https://m.media-amazon.com/images/I/71O2IetwGjL.jpg'
  },
  { 
    id: 3, 
    title: 'Мастер и Маргарита', 
    author: 'Михаил Булгаков', 
    year: 1967, 
    genre: 'Роман',
    available: false,
    rating: 4.9,
    image: 'https://m.media-amazon.com/images/I/81tI8BQqk-L.jpg'
  },
  { 
    id: 4, 
    title: 'Анна Каренина', 
    author: 'Лев Толстой', 
    year: 1877, 
    genre: 'Роман',
    available: true,
    rating: 4.6,
    image: 'https://m.media-amazon.com/images/I/81JZINkK1ML.jpg'
  },
  { 
    id: 5, 
    title: '1984', 
    author: 'Джордж Оруэлл', 
    year: 1949, 
    genre: 'Антиутопия',
    available: true,
    rating: 4.8,
    image: 'https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg'
  },
  { 
    id: 6, 
    title: 'Улисс', 
    author: 'Джеймс Джойс', 
    year: 1922, 
    genre: 'Модернизм',
    available: true,
    rating: 4.5,
    image: 'https://m.media-amazon.com/images/I/81nXxGjQ4BL.jpg'
  }
];

// Асинхронный thunk для имитации загрузки книг
export const fetchBooks = createAsyncThunk(
  'books/fetchBooks',
  async () => {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 1000));
    return initialBooks;
  }
);

const initialState = {
  items: [],
  filteredItems: [],
  searchTerm: '',
  selectedGenre: 'Все',
  loading: false,
  error: null,
  borrowedBooks: [],
};

export const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    borrowBook: (state, action) => {
      const bookId = action.payload;
      const book = state.items.find(b => b.id === bookId);
      if (book && book.available) {
        book.available = false;
        state.borrowedBooks.push(book);
      }
    },
    returnBook: (state, action) => {
      const bookId = action.payload;
      const book = state.items.find(b => b.id === bookId);
      if (book) {
        book.available = true;
        state.borrowedBooks = state.borrowedBooks.filter(b => b.id !== bookId);
      }
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      // Фильтрация книг по поиску
      state.filteredItems = state.items.filter(book =>
        book.title.toLowerCase().includes(action.payload.toLowerCase()) ||
        book.author.toLowerCase().includes(action.payload.toLowerCase())
      );
    },
    setSelectedGenre: (state, action) => {
      state.selectedGenre = action.payload;
    },
    addBook: (state, action) => {
      const newBook = {
        ...action.payload,
        id: Date.now(),
        available: true
      };
      state.items.push(newBook);
    },
    removeBook: (state, action) => {
      state.items = state.items.filter(book => book.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// Экшены
export const { 
  borrowBook, 
  returnBook, 
  setSearchTerm, 
  setSelectedGenre, 
  addBook, 
  removeBook 
} = booksSlice.actions;

// Селекторы
export const selectAllBooks = (state) => state.books.items;
export const selectFilteredBooks = (state) => {
  const { items, searchTerm, selectedGenre } = state.books;
  
  return items.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'Все' || book.genre === selectedGenre;
    
    return matchesSearch && matchesGenre;
  });
};
export const selectBorrowedBooks = (state) => state.books.borrowedBooks;
export const selectBooksLoading = (state) => state.books.loading;
export const selectGenres = (state) => {
  const genres = state.books.items.map(book => book.genre);
  return ['Все', ...new Set(genres)];
};

export default booksSlice.reducer;