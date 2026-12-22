import { Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { userLogout } from "../redux/userSlice.js";
import { handleCoverError } from "../utils/coverFallback.js";
import "./Account.css";

function Profile({ books, wishlist, onToggleWishlist }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.currentUser);
  const savedBooks = books.filter((book) => wishlist.includes(book.id));
  const displayName = user?.fullName || "Your BookNest profile";
  const initial = user?.fullName?.trim().charAt(0).toUpperCase() || "R";

  return (
    <Container className="account-page profile-page">
      <header className="profile-heading">
        <div>
          <p className="account-kicker">Your little corner of BookNest</p>
          <h1>Reader profile</h1>
          <p className="profile-intro">
            Keep the books you love close, and find your next chapter when
            you’re ready.
          </p>
        </div>
        {user ? (
          <button
            className="profile-sign-in"
            type="button"
            onClick={() => dispatch(userLogout())}
          >
            Sign out
          </button>
        ) : (
          <Link className="profile-sign-in" to="/auth">
            Sign in or create an account
          </Link>
        )}
      </header>

      <section className="profile-overview" aria-labelledby="profile-name">
        <div className="profile-avatar" aria-hidden="true">
          {initial}
        </div>
        <div className="profile-identity">
          <p className="profile-status">
            {user ? "BOOKNEST READER" : "GUEST READER"}
          </p>
          <h2 id="profile-name">{displayName}</h2>
          <p>
            {user
              ? user.email
              : "Sign in to personalize your account and keep your saved shelf with you."}
          </p>
        </div>
        <div className="profile-stat">
          <span>{savedBooks.length}</span>
          <small>{savedBooks.length === 1 ? "saved book" : "saved books"}</small>
        </div>
      </section>

      <section className="profile-shelf" aria-labelledby="saved-shelf-title">
        <div className="profile-shelf-heading">
          <div>
            <p className="account-kicker">A few for later</p>
            <h2 id="saved-shelf-title">Your saved shelf</h2>
          </div>
          <Link to="/#catalog" className="profile-browse-link">
            Browse the shelves
          </Link>
        </div>

        {savedBooks.length === 0 ? (
          <div className="profile-empty-shelf">
            <p>Your saved shelf is waiting for its first story.</p>
            <Link to="/#catalog">Find a book to save</Link>
          </div>
        ) : (
          <div className="profile-saved-books">
            {savedBooks.map((book) => (
              <article className="profile-book" key={book.id}>
                <img
                  src={book.image}
                  alt=""
                  loading="lazy"
                  onError={handleCoverError}
                />
                <div>
                  <p>{book.genre}</p>
                  <h3>{book.title}</h3>
                  <span>{book.author}</span>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${book.title} from your saved shelf`}
                  onClick={() => onToggleWishlist(book.id)}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}

export default Profile;
