import { Container } from "react-bootstrap";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileActions from "../components/profile/ProfileActions";

export default function ProfilePage({ auth, onLogout }) {
  return (
    <Container className="mt-5 text-center">
      <ProfileHeader username={auth?.user?.username} />
      <ProfileActions onLogout={onLogout} />
    </Container>
  );
} 