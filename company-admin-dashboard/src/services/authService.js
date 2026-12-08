
 // Dummy login function - baad mein real backend API lagegi
export const loginUser = async (credentials) => {
  const { email, password } = credentials;

  // Practice ke liye fixed demo credentials
  const demoEmail = "admin@example.com";
  const demoPassword = "Admin@123";

  // Email aur password match nahi hue toh error bhejo
  if (email !== demoEmail || password !== demoPassword) {
    throw new Error("Invalid email or password");
  }

  // Credentials correct hain toh dummy response return karo
  return {
    message: "Login successful",

    user: {
      id: 1,
      name: "Shivam",
      email: demoEmail,
      role: "Admin", // Role ko "admin" ya "user" set karo
    },

    // Ye sirf demo token hai, real authentication token nahi
    token: "demo-auth-token-123",
  };
};
