import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import {
  Button,
  Col,
  Container,
  Form,
  Row,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { orderPlaced } from "../redux/ordersSlice.js";
import { bookStockPurchased } from "../redux/booksSlice.js";
import { calculateCartTotals } from "../utils/checkout.js";

const checkoutSchema = Yup.object({
  fullName: Yup.string().trim().required("Full name is required"),
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  phone: Yup.string()
    .trim()
    .matches(/^(?=.*\d)[0-9+\s-]{7,15}$/, "Enter a valid phone number")
    .required("Phone number is required"),
  address: Yup.string().trim().required("Delivery address is required"),
  city: Yup.string().trim().required("City is required"),
  postalCode: Yup.string()
    .trim()
    .matches(/^[A-Za-z0-9][A-Za-z0-9 -]{3,9}$/, "Enter a valid postal code")
    .required("Postal code is required"),
  paymentMethod: Yup.string().required("Select a payment method"),
});

function Checkout({ cart, onClearCart }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const books = useSelector((state) => state.books);
  const user = useSelector((state) => state.user.currentUser);
  const [submissionStarted, setSubmissionStarted] = useState(false);
  const detailedCart = cart.map((item) => {
    const book = books.find((catalogBook) => catalogBook.id === item.id);
    return {
      ...item,
      book,
      currentItem: book || item,
    };
  });
  const pricedCart = detailedCart.map((item) => ({
    ...item,
    price: item.currentItem.price,
  }));
  const totals = calculateCartTotals(pricedCart);

  const handleSubmit = (values, { setSubmitting }) => {
    if (submissionStarted) {
      return;
    }
    setSubmissionStarted(true);
    const unavailableItem = detailedCart.find(
      (item) => !item.book || item.quantity > item.book.stock,
    );
    if (unavailableItem) {
      toast.error(
        `${unavailableItem.title} is no longer available in that quantity.`,
      );
      setSubmissionStarted(false);
      setSubmitting(false);
      return;
    }

    const items = detailedCart.map(({ book, quantity }) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      image: book.image,
      price: book.price,
      quantity,
    }));
    const order = {
      id: `BN-${Date.now()}`,
      userEmail: user.email,
      date: new Date().toISOString(),
      items,
      totalItems: totals.totalItems,
      totalAmount: totals.subtotal,
      deliveryDetails: {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        postalCode: values.postalCode.trim(),
      },
      paymentMethod: values.paymentMethod,
    };

    dispatch(bookStockPurchased(items));
    dispatch(orderPlaced(order));
    onClearCart();
    navigate(`/order-success/${encodeURIComponent(order.id)}`);
    setSubmitting(false);
  };

  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <Container>
          <section className="checkout-empty">
            <h1>Your bag is empty</h1>
            <p>Add a book before checking out.</p>
            <Button as={Link} to="/" variant="primary">
              Browse the shelves
            </Button>
          </section>
        </Container>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <Container>
        <header className="mb-4">
          <p className="account-kicker">Final review</p>
          <h1>Checkout</h1>
        </header>
        <Formik
          initialValues={{
            fullName: user.fullName || "",
            email: user.email || "",
            phone: "",
            address: "",
            city: "",
            postalCode: "",
            paymentMethod: "Cash on Delivery",
          }}
          validationSchema={checkoutSchema}
          onSubmit={handleSubmit}>
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit: submitForm,
            isSubmitting,
          }) => (
            <Form noValidate onSubmit={submitForm}>
              <Row className="g-4">
                <Col lg={7}>
                  <section className="checkout-panel">
                    <h2>Delivery details</h2>
                    <Row className="g-3">
                      <Col sm={6}>
                        <Form.Group controlId="booknest-full-name">
                          <Form.Label>Full name</Form.Label>
                          <Form.Control
                            name="fullName"
                            value={values.fullName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.fullName && Boolean(errors.fullName)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.fullName}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="booknest-email">
                          <Form.Label>Email address</Form.Label>
                          <Form.Control
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.email && Boolean(errors.email)}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.email}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="booknest-phone">
                          <Form.Label>Phone number</Form.Label>
                          <Form.Control
                            name="phone"
                            type="tel"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.phone && Boolean(errors.phone)}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.phone}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="booknest-city">
                          <Form.Label>City</Form.Label>
                          <Form.Control
                            name="city"
                            value={values.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={touched.city && Boolean(errors.city)}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.city}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group controlId="booknest-address">
                          <Form.Label>Street address</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={2}
                            name="address"
                            value={values.address}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.address && Boolean(errors.address)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.address}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="booknest-postal-code">
                          <Form.Label>Postal code</Form.Label>
                          <Form.Control
                            name="postalCode"
                            value={values.postalCode}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={
                              touched.postalCode &&
                              Boolean(errors.postalCode)
                            }
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.postalCode}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>
                    <fieldset className="checkout-payment">
                      <legend>Payment method</legend>
                      <Form.Check
                        type="radio"
                        id="booknest-cash-on-delivery"
                        name="paymentMethod"
                        label="Cash on Delivery"
                        value="Cash on Delivery"
                        checked={
                          values.paymentMethod === "Cash on Delivery"
                        }
                        onChange={handleChange}
                      />
                      <p className="text-muted mb-0">
                        This demo does not process online payments.
                      </p>
                    </fieldset>
                  </section>
                </Col>
                <Col lg={5}>
                  <aside className="checkout-panel checkout-summary">
                    <h2>Order summary</h2>
                    {detailedCart.map(({ id, quantity, currentItem }) => (
                      <div className="checkout-item" key={id}>
                        <img
                          src={currentItem.image}
                          alt={currentItem.title}
                        />
                        <div>
                          <strong>{currentItem.title}</strong>
                          <span>
                            {quantity} × ₹
                            {currentItem.price.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <strong>
                          ₹
                          {(currentItem.price * quantity).toLocaleString(
                            "en-IN",
                          )}
                        </strong>
                      </div>
                    ))}
                    <div className="checkout-totals">
                      <div>
                        <span>Books</span>
                        <strong>{totals.totalItems}</strong>
                      </div>
                      <div className="checkout-total">
                        <span>Total</span>
                        <strong>
                          ₹{totals.subtotal.toLocaleString("en-IN")}
                        </strong>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      className="w-100"
                      disabled={isSubmitting || submissionStarted}>
                      Place order
                    </Button>
                    <Button
                      as={Link}
                      to="/cart"
                      variant="link"
                      className="w-100 mt-2">
                      Back to bag
                    </Button>
                  </aside>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </Container>
    </main>
  );
}

export default Checkout;
