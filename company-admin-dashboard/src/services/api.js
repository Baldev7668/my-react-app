
import axios from "axios";

// Axios ka common instance bana rahe hain
const api = axios.create({
  // Practice API ka base URL
  baseURL: "https://jsonplaceholder.typicode.com",

  // Request kitni der tak wait karegi
  timeout: 10000,

  // Backend se JSON response expect kar rahe hain
  headers: {
    "Content-Type": "application/json",
  },
});


// Request Interceptor
api.interceptors.request.use(
  (config) => {
    // Browser se saved token nikalo
    const token = localStorage.getItem("token");

    // Token available hai toh request ke header mein add karo
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Updated request Axios ko wapas bhejo
    return config;
  },
  (error) => {
    // Request create hone mein error aaye toh reject karo
    return Promise.reject(error);
  }
);


// Response Interceptor

api.interceptors.response.use(
  // API successful hone par response return karo
  (response) => {
    return response;
  },

  // API fail hone par yahan aayenge
  (error) => {
    const status = error.response?.status;

    let message = "Something went wrong. Please try again.";

    // Server se response nahi mila
    if (!error.response) {
      if (error.code === "ECONNABORTED") {
        message = "Request timeout. Please try again.";
      } else {
        message = "Network error. Please check your internet connection.";
      }
    }

    // Request mein problem
    else if (status === 400) {
      message = "Invalid request. Please check your input.";
    }

    // Authentication fail
    else if (status === 401) {
      message = "Session expired. Please login again.";

      // Invalid/expired token aur saved user clear karo
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // Login page par bhejo
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }

    // Permission nahi hai
    else if (status === 403) {
      message = "You do not have permission to perform this action.";
    }

    // Resource nahi mila
    else if (status === 404) {
      message = "Requested resource was not found.";
    }

    // Backend server error
    else if (status >= 500) {
      message = "Server error. Please try again later.";
    }

    // Error ko meaningful message ke saath reject karo
    return Promise.reject(new Error(message));
  }
);


export default api;
