import LandingCard from "./LandingCard";

export default function LandingMainCard({ auth }) {
  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <LandingCard auth={auth} />
    </div>
  );
} 