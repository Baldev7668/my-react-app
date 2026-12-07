
import api from "./api";

// Backend se users ki list lene ke liye function
export const getUsers = async () => {
  // GET request bhej rahe hain
  const response = await api.get("/users");

  // Sirf actual users data return kar rahe hain
  return response.data;
};


// POST: Backend mein naya user add karna
export const createUser = async (userData) => {
  // User ka data backend ko bhej rahe hain
  const response = await api.post("/users", userData);

  // Backend ka response return kar rahe hain
  return response.data;
};


// Existing user ko update karne ke liye PUT API
export const updateUser = async (userId, userData) => {
  const response = await api.put(`/users/${userId}`, userData);

  return response.data;
};

// Existing user ko delete karne ke liye DELETE API
export const deleteUser = async (userId) => {
  const response = await api.delete(`/users/${userId}`);

  return response.data;
};