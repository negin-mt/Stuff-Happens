import React from "react";
import { Container } from "react-bootstrap";
import LandingInstructions from "../components/landing/LandingInstructions";
import LandingMainCard from "../components/landing/LandingMainCard";

export default function LandingPage({ auth }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 40%, #fbc2eb 80%, #a1c4fd 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem"
      }}
    >
      <Container className="mt-4">
        <LandingInstructions />
        <LandingMainCard auth={auth} />
      </Container>
    </div>
  );
}
