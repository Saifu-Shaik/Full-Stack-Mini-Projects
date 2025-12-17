import React from 'react';
import { Offcanvas, ListGroup, Button } from 'react-bootstrap';

const Cart = ({ show, handleClose, cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <Offcanvas show={show} onHide={handleClose} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Shopping Cart</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            <ListGroup>
              {cartItems.map((item, index) => (
                <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                  {item.name} - ₹{item.price}
                  <Button variant="danger" size="sm" onClick={() => removeFromCart(index)}>Remove</Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <h5 className="mt-3">Total: ₹{total}</h5>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Cart;
