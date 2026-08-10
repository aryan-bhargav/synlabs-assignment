// here methods/controller available for api usage 
const API_URL = "https://jsonplaceholder.typicode.com/users";

// get all  users
export const getUsers = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) throw new Error("Failed to fetch users");

  return response.json();
};

// get single user only
export const getUser = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) throw new Error("Failed to fetch user");

  return response.json();
};

// create user
export const createUser = async (user) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) throw new Error("Failed to create user");

  return response.json();
};

// update user
export const updateUser = async (id, user) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json",},
    body: JSON.stringify(user),
  });

  if (!response.ok) throw new Error("Failed to update user");
  return response.json();
};

// delete user
export const deleteUser = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete user");
  }

  return true;
};