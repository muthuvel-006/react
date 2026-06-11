import React, { useState } from "react";
import { Navbar, Nav, Container, Card, Button, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>E-Commerce Store</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#cart">Cart ({cart.length})</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <h2 id="products">Products</h2>

        <Row>
          {products.map((product) => (
            <Col md={3} key={product.id} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>₹{product.price}</Card.Text>
                  <Button variant="primary" onClick={() => addToCart(product)}>
                    Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <h2 id="cart" className="mt-5">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Cart is empty.</p>
        ) : (
          cart.map((item, index) => (
            <Card key={`${item.id}-${index}`} className="mb-2">
              <Card.Body className="d-flex justify-content-between align-items-center">
                <span>{item.name} - ₹{item.price}</span>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </Button>
              </Card.Body>
            </Card>
          ))
        )}
      </Container>
    </>
  );
}

export default App;
