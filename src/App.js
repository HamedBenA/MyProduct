// src/App.js
import React from "react";
import { Button, Card, Container } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

function App() {
  const firstName = "Hamed"; // Mets ton prénom ici (ou laisse vide pour tester la condition)

  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      <Card style={{ width: "22rem", boxShadow: "0 0 10px rgba(0,0,0,0.2)" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
          <Button variant="primary" className="mt-3 w-100">
            Acheter
          </Button>
        </Card.Body>
      </Card>

      <div className="mt-3 text-center">
        <h3>
          Hello, {firstName ? firstName : "there"}!
        </h3>
        {firstName && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="user"
            width="80"
            style={{ marginTop: "10px", borderRadius: "50%" }}
          />
        )}
      </div>
    </Container>
  );
}

export default App;
