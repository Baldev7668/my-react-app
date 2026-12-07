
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
  (response) => {
    // API successful hone par response return karo
    return response;
  },

  (error) => {
    // API fail hone par common error message nikalo
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

    // Error ko calling function tak bhejo
    return Promise.reject(new Error(message));
  }
);

export default api;
