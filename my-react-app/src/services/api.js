// Axios library import kar rahe hain.
import axios from "axios";

// Axios ka common instance bana rahe hain.
const api = axios.create({

    // Backend ka base URL yahan set hoga.
    baseURL: "http://localhost:3000",

    // Request ka response aane ke liye maximum wait time.
    timeout: 10000,
});

// API instance ko doosri files mein use karne ke liye export kar rahe hain.
export default api;