import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { bookAdded, bookDeleted, bookUpdated } from "../redux/booksSlice.js";

const bookFields = [
  ["title", "Title", "text"],
  ["author", "Author", "text"],
  ["genre", "Genre", "text"],
  ["publisher", "Publisher", "text"],
  ["price", "Price", "number"],
  ["rating", "Rating", "number"],
  ["stock", "Stock", "number"],
  ["publishedYear", "Published year", "number"],
  ["pages", "Pages", "number"],
  ["language", "Language", "text"],
  ["image", "Cover image URL", "url"],
];

const emptyBook = {
  title: "",
  author: "",
  genre: "",
  publisher: "",
  price: "",
  rating: "",
  stock: "",
  publishedYear: "",
  pages: "",
  language: "",
  image: "",
};

function Admin({ books, editingId }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const visibleBooks = useMemo(
    () =>
      currentUser?.role === "admin"
        ? books
        : books.filter((book) => book.sellerEmail === currentUser?.email),
    [books, currentUser?.email, currentUser?.role],
  );
  const [editingBook, setEditingBook] = useState(null);
  const [message, setMessage] = useState("");
  const [formValues, setFormValues] = useState(emptyBook);

  useEffect(() => {
    if (!editingId) {
      return;
    }
    const selectedBook = visibleBooks.find(
      (book) => String(book.id) === String(editingId),
    );
    if (selectedBook) {
      setEditingBook(selectedBook);
      setFormValues({
        title: selectedBook.title,
        author: selectedBook.author,
        genre: selectedBook.genre,
        publisher: selectedBook.publisher,
        price: selectedBook.price,
        rating: selectedBook.rating,
        stock: selectedBook.stock,
        publishedYear: selectedBook.publishedYear,
        pages: selectedBook.pages,
        language: selectedBook.language,
        image: selectedBook.image,
      });
    }
  }, [editingId, visibleBooks]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));
  };

  const startEditing = (book) => {
    if (book.isApiBook) {
      return;
    }

    setEditingBook(book);
    setFormValues({
      title: book.title,
      author: book.author,
      genre: book.genre,
      publisher: book.publisher,
      price: book.price,
      rating: book.rating,
      stock: book.stock,
      publishedYear: book.publishedYear,
      pages: book.pages,
      language: book.language,
      image: book.image,
    });
  };

  const cancelEditing = () => {
    setEditingBook(null);
    setFormValues(emptyBook);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const book = { ...formValues };
    for (const field of ["price", "rating", "stock", "publishedYear", "pages"]) {
      book[field] = Number(book[field]);
    }
    book.isAvailable = book.stock > 0;

    if (editingBook) {
      dispatch(bookUpdated({ ...editingBook, ...book }));
      setMessage("Book details updated.");
    } else {
      dispatch(bookAdded({ ...book, sellerEmail: currentUser?.email }));
      setMessage("Book added to the catalog.");
    }
    setEditingBook(null);
    setFormValues(emptyBook);
  };

  const handleDelete = (book) => {
    if (book.isApiBook) {
      return;
    }

    if (window.confirm(`Remove "${book.title}" from the catalog?`)) {
      dispatch(bookDeleted(book.id));
      setMessage("Book removed from the catalog.");
    }
  };

  return (
    <main className="account-page">
      <header className="profile-heading">
        <div><p className="account-kicker">BookNest administration</p><h1>Manage the catalog</h1></div>
        <Link className="profile-sign-in" to="/">Back to shelves</Link>
      </header>
      <section className="profile-shelf">
        <h2>{editingBook ? "Edit book" : "Add a book"}</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="row g-3">
            {bookFields.map(([name, label, type]) => (
              <label className="col-md-6" key={name}>
                {label}
                <input
                  name={name}
                  type={type}
                  min={type === "number" ? "0" : undefined}
                  step={name === "rating" ? "0.1" : "1"}
                  required
                  value={formValues[name]}
                  onChange={handleFormChange}
                />
              </label>
            ))}
          </div>
          <div className="d-flex gap-2 mt-3">
            <button className="auth-submit" type="submit">{editingBook ? "Save changes" : "Add book"}</button>
            {editingBook && <button className="profile-sign-in" type="button" onClick={cancelEditing}>Cancel</button>}
          </div>
        </form>
        {message && <p role="status">{message}</p>}
      </section>
      <section className="profile-shelf">
        <h2>Books ({visibleBooks.length})</h2>
        <div className="d-grid gap-2">
          {visibleBooks.map((book) => (
            <article className="profile-book" key={book.id}>
              <div><h3>{book.title}</h3><span>{book.author} · {book.stock} in stock</span></div>
              {book.isApiBook ? (
                <span className="text-muted">Open Library read-only</span>
              ) : (
                <div className="d-flex gap-2">
                  <button type="button" onClick={() => startEditing(book)}>Edit</button>
                  <button type="button" onClick={() => handleDelete(book)}>Delete</button>
                </div>
              )}
            </article>
          ))}
          {visibleBooks.length === 0 && <p>No books are currently listed.</p>}
        </div>
      </section>
    </main>
  );
}

export default Admin;
