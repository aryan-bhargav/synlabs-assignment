import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import UserForm from "../components/UserForm";
import { getUsers, createUser, updateUser, deleteUser } from "../api";
import UserSkeleton from "../components/UserSkeleton";

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  // Fetch users when the page loads.
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setError("");
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        setError("Unable to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleCreate = async (userData) => {
    try {
      setError("");

      const newUser = await createUser(userData);

      // we just create a new user and add into our 'currentUsers' array after refresh it was removed and fill with default users list
      setUsers((currentUsers) => [...currentUsers, newUser]);
    } catch (error) {
      setError("Unable to create user.");
      throw error;
    }
  };

  const handleUpdate = async (userData) => {
    try {
      setError("");

      const updatedUser = await updateUser(editingUser.id, {
        ...editingUser,
        ...userData,
      });

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === editingUser.id
            ? { ...user, ...updatedUser, ...userData }
            : user
        )
      );

      setEditingUser(null);
    } catch (error) {
      setError("Unable to update user.");
      throw error;
    }
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteUser(id);
      // Remove the user from the UI after successful DELETE operation performed .
      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== id)
      );
    } catch (error) {
      setError("Unable to delete user.");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <header className="header">
          <h1>User Management Assignment by SynLabs.io</h1>
        </header>
        <UserForm user={editingUser}
          onSubmit={editingUser ? handleUpdate : handleCreate}
          onCancel={() => setEditingUser(null)}
        />
        <h2 className="section-title">Users</h2>
        <UserSkeleton />
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>User Management Assignment by SynLabs.io</h1>
        </div>
      </header>

      {error && <div className="error">{error}</div>}

      <UserForm
        user={editingUser}
        onSubmit={editingUser ? handleUpdate : handleCreate}
        onCancel={() => setEditingUser(null)}
      />

      <section>
        <h2 className="section-title">Users</h2>

        <div className="user-grid">
          {users.map((user) => (
            <div className="user-card" key={user.id}>
              <h3>{user.name}</h3>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Phone:</strong> {user.phone}
              </p>

              <div className="card-buttons">
                <Link to={`/users/${user.id}`} className="view-btn">
                  View
                </Link>

                <button
                  className="edit-btn"
                  onClick={() => setEditingUser(user)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;