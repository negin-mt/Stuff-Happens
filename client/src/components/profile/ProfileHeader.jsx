export default function ProfileHeader({ username }) {
  return (
    <div className="text-center">
      <h2 className="display-4 fw-bold text-primary mb-4">👋 Welcome, {username || "User"}!</h2>
      <p className="lead text-muted mb-4">Manage your account, start a game, or view your history.</p>
      <div className="bg-primary bg-opacity-10 p-3 rounded shadow-sm">
        <span className="text-primary">💡</span>
        <span className="text-primary ms-2">Click "Start a Game" to play or "View History" to see your past games.</span>
      </div>
    </div>
  );
} 