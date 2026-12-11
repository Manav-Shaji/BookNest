import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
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

function Admin({ books }) {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const [editingBook, setEditingBook] = useState(null);
  const [message, setMessage] = useState("");

  if (!user || user.role !== "admin") return <Navigate to="/" replace />;

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const book = Object.fromEntries(formData.entries());
    for (const field of ["price", "rating", "stock", "publishedYear", "pages"]) {
      book[field] = Number(book[field]);
    }
    book.isAvailable = book.stock > 0;

    if (editingBook) {
      dispatch(bookUpdated({ ...editingBook, ...book }));
      setMessage("Book details updated.");
    } else {
      dispatch(bookAdded(book));
      setMessage("Book added to the catalog.");
    }
    setEditingBook(null);
  };

  const handleDelete = (book) => {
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
        <form className="auth-form" key={editingBook?.id ?? "new-book"} onSubmit={handleSubmit}>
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
                  defaultValue={editingBook?.[name] ?? ""}
                />
              </label>
            ))}
          </div>
          <div className="d-flex gap-2 mt-3">
            <button className="auth-submit" type="submit">{editingBook ? "Save changes" : "Add book"}</button>
            {editingBook && <button className="profile-sign-in" type="button" onClick={() => setEditingBook(null)}>Cancel</button>}
          </div>
        </form>
        {message && <p role="status">{message}</p>}
      </section>
      <section className="profile-shelf">
        <h2>Books ({books.length})</h2>
        <div className="d-grid gap-2">
          {books.map((book) => (
            <article className="profile-book" key={book.id}>
              <div><h3>{book.title}</h3><span>{book.author} · {book.stock} in stock</span></div>
              <div className="d-flex gap-2">
                <button type="button" onClick={() => setEditingBook(book)}>Edit</button>
                <button type="button" onClick={() => handleDelete(book)}>Delete</button>
              </div>
            </article>
          ))}
          {books.length === 0 && <p>No books are currently listed.</p>}
        </div>
      </section>
    </main>
  );
}

export default Admin;
