import { useEffect, useState } from "react";

function UserForm({ user, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  // When we edit a user, fill the form with the existing data.
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    } else setFormData({ name: "", email: "", phone: "", });
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value, });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit(formData);

      // Clear the form after creating a user.
      if (!user) setFormData({ name: "", email: "", phone: "" });
    } catch (error) {
      // Error is handled by the parent component.
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>{user ? "Edit User" : "Create User"}</h2>

      {/* name */}
      <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
      {/* email */}
      <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      {/* phone */}
      <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />

      <div className="form-buttons">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : user ? "Update User" : "Create User"}
        </button> 

        {user && (
          <button type="button" className="cancel-btn" onClick={onCancel}>  Cancel </button>
        )}
      </div>
    </form>
  );
}

export default UserForm;