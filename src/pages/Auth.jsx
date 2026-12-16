import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DEMO_ADMIN_EMAIL, userLogin, userRegister } from "../redux/userSlice.js";
import "./Account.css";

const loginValues = {
  email: "",
  password: "",
};

const registrationValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const loginSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const registrationSchema = Yup.object({
  fullName: Yup.string().trim().required("Full name is required"),
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});

function Auth() {
  const [mode, setMode] = useState("sign-in");
  const [feedback, setFeedback] = useState("");
  const isCreatingAccount = mode === "create-account";
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user.users);

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setFeedback("");
  };

  const handleSubmit = (values) => {
    setFeedback("");

    if (isCreatingAccount) {
      const email = values.email.trim().toLowerCase();
      if (users.some((user) => user.email === email)) {
        setFeedback("An account already uses this email.");
        return;
      }

      dispatch(
        userRegister({
          fullName: values.fullName.trim(),
          email,
          password: values.password,
          role: email === DEMO_ADMIN_EMAIL ? "admin" : "user",
        }),
      );
      setFeedback("Account created. Sign in to continue.");
      setMode("sign-in");
      return;
    }

    const email = values.email.trim().toLowerCase();
    const account = users.find(
      (user) => user.email === email && user.password === values.password,
    );
    if (!account) {
      setFeedback("Email or password is incorrect.");
      return;
    }

    dispatch(userLogin({ fullName: account.fullName, email: account.email, role: account.role || "user" }));
    navigate(location.state?.from || "/profile");
  };

  return (
    <section className="account-page auth-page">
      <div className="auth-story">
        <Link to="/" className="auth-wordmark">
          BookNest
        </Link>
        <div className="auth-story-copy">
          <p className="account-kicker">A place for your next chapter</p>
          <h1>Good books feel even better when they’re yours.</h1>
          <p>
            Sign in to keep your saved reads close and make a little room for
            your next favourite.
          </p>
        </div>
        <div className="auth-book-art" aria-hidden="true">
          <span className="auth-book auth-book-back" />
          <span className="auth-book auth-book-front">
            <small>BOOKNEST EDITION</small>
            <strong>Stories<br />to keep</strong>
            <i />
          </span>
          <span className="auth-book-note">turn the page</span>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-heading">
          <p className="account-kicker">Welcome to BookNest</p>
          <h2>{isCreatingAccount ? "Make it yours" : "Welcome back"}</h2>
          <p>
            {isCreatingAccount
              ? "Create an account to start your personal bookshelf."
              : "Sign in to pick up right where you left off."}
          </p>
        </div>

        <div className="auth-mode-switch" aria-label="Account options">
          <button
            type="button"
            className={mode === "sign-in" ? "is-selected" : ""}
            aria-pressed={mode === "sign-in"}
            onClick={() => handleModeChange("sign-in")}
          >
            Sign in
          </button>
          <button
            type="button"
            className={isCreatingAccount ? "is-selected" : ""}
            aria-pressed={isCreatingAccount}
            onClick={() => handleModeChange("create-account")}
          >
            Create account
          </button>
        </div>

        <Formik
          key={mode}
          initialValues={isCreatingAccount ? registrationValues : loginValues}
          validationSchema={isCreatingAccount ? registrationSchema : loginSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit: submitForm,
          }) => (
            <form className="auth-form" noValidate onSubmit={submitForm}>
              {isCreatingAccount && (
                <>
                  <label htmlFor="account-full-name">Full name</label>
                  <input
                    autoComplete="name"
                    id="account-full-name"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    aria-invalid={touched.fullName && Boolean(errors.fullName)}
                  />
                  {touched.fullName && errors.fullName && (
                    <p className="auth-feedback" role="alert">{errors.fullName}</p>
                  )}
                </>
              )}
              <label htmlFor="account-email">Email address</label>
              <input
                autoComplete="email"
                id="account-email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
                aria-invalid={touched.email && Boolean(errors.email)}
              />
              {touched.email && errors.email && (
                <p className="auth-feedback" role="alert">{errors.email}</p>
              )}

              <label htmlFor="account-password">Password</label>
              <input
                autoComplete={isCreatingAccount ? "new-password" : "current-password"}
                id="account-password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="At least 6 characters"
                aria-invalid={touched.password && Boolean(errors.password)}
              />
              {touched.password && errors.password && (
                <p className="auth-feedback" role="alert">{errors.password}</p>
              )}

              {isCreatingAccount && (
                <>
                  <label htmlFor="account-confirm-password">
                    Confirm password
                  </label>
                  <input
                    autoComplete="new-password"
                    id="account-confirm-password"
                    name="confirmPassword"
                    type="password"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Repeat your password"
                    aria-invalid={
                      touched.confirmPassword && Boolean(errors.confirmPassword)
                    }
                  />
                  {touched.confirmPassword && errors.confirmPassword && (
                    <p className="auth-feedback" role="alert">
                      {errors.confirmPassword}
                    </p>
                  )}
                </>
              )}

              <button className="auth-submit" type="submit">
                {isCreatingAccount ? "Create account" : "Sign in"}
              </button>
              {feedback && (
                <p className="auth-feedback" role="status">
                  {feedback}
                </p>
              )}
            </form>
          )}
        </Formik>

        <p className="auth-guest-note">
          Just browsing? <Link to="/profile">Visit your guest profile</Link>
        </p>
        <p className="auth-guest-note">
          Demo only: account details are stored in this browser and are not
          secure authentication.
        </p>
        <p className="auth-guest-note">Demo administrator: {DEMO_ADMIN_EMAIL}</p>
      </div>
    </section>
  );
}

export default Auth;
