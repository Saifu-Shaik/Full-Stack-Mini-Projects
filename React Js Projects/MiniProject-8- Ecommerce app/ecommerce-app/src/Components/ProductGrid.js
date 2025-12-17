import React from "react";
import { Row, Col, Container } from "react-bootstrap";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, addToCart }) => {
  return (
    <Container className="my-4">
      <Row>
        {products.map((product) => (
          <Col key={product.id} sm={6} md={4} lg={3} className="mb-4">
            <ProductCard product={product} addToCart={addToCart} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductGrid;
