import { useAuth } from "../auth/AuthContext";

const UserDashboard = () => {
  const { logout } = useAuth();

  return (
    <>
      <h1>User Dashboard</h1>
      <button onClick={logout}>Logout</button>
    </>
  );
};

export default UserDashboard;
