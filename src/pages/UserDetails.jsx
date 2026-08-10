import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUser } from "../api";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setError("");

        const data = await getUser(id);
        setUser(data);
      } catch (error) {
        setError("Unable to load user details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="center-message">
        <div className="spinner"></div>
        <p>Loading user...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="center-message">
        <p className="error">{error}</p>
        <Link to="/" className="view-btn">
          Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <Link to="/" className="back-link">
        ← Back to Users
      </Link>

      <div className="details-card">
        <h1>{user.name}</h1>

        <div className="detail-row">
          <strong>Email</strong>
          <span>{user.email}</span>
        </div>

        <div className="detail-row">
          <strong>Phone</strong>
          <span>{user.phone}</span>
        </div>

        <div className="detail-row">
          <strong>Username</strong>
          <span>{user.username}</span>
        </div>

        <div className="detail-row">
          <strong>Website</strong>
          <span>{user.website}</span>
        </div>

        <div className="detail-row">
          <strong>Company</strong>
          <span>{user.company?.name}</span>
        </div>

        <div className="detail-row">
          <strong>City</strong>
          <span>{user.address?.city}</span>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;