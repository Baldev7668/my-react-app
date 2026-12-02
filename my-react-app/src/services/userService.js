// export async function getUsers() {

//     const response = await fetch(
//         "https://jsonplaceholder.typicode.com/users"
//     );

//     if (!response.ok) {
//         throw new Error("Failed to fetch users");
//     }

//     const data = await response.json();

//     return data;
// }



// Data fetch throw axios

// import axios from "axios"; // Axios library import ki, jisse API requests bhej sakte hain

// const API_URL = "https://jsonplaceholder.typicode.com/users"; // Users API ka URL ek variable mein rakha

// export async function getUsers() { // getUsers naam ka function banaya aur export kiya

//     const response = await axios.get(API_URL); // GET request bheji aur server ke response ka wait kiya

//     return response.data; // Axios response ke andar se actual data return kiya

// }


// Post Example:


import axios from "axios"; // Axios library import ki

const API_URL = "https://jsonplaceholder.typicode.com/users"; // Users API ka URL store kiya

export async function getUsers() { // Users receive karne ka function banaya

    const response = await axios.get(API_URL); // GET request bheji

    return response.data; // API se mila users ka data return kiya

} // getUsers function close kiya

export async function createUser(userData) { // Naya user create karne ka function banaya

    const response = await axios.post(API_URL, userData); // POST request bheji aur userData backend ko send kiya

    return response.data; // Backend ka response return kiya

} // createUser function close kiya