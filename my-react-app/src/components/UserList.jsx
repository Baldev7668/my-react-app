// import { useEffect, useState } from "react"; // React ke state aur effect hooks import kiye

// import { getUsers } from "../services/userService"; // Service file se API function import kiya

// function UserList() { // UserList component banaya

//     const [users, setUsers] = useState([]); // API se aane wale users ko store karne ke liye state

//     const [loading, setLoading] = useState(true); // API data aane tak loading true rakhi

//     const [error, setError] = useState(""); // API fail hone par error message store karne ke liye state

//     useEffect(() => { // Component load hone par API call karne ke liye effect

//         async function fetchUsers() { // Asynchronous function banaya kyunki API response aane mein time lagta hai

//             try { // API call ko safely execute karne ke liye try block

//                 const data = await getUsers(); // Service function call kiya aur API data receive kiya

//                 setUsers(data); // Received users ko React state mein store kiya

//             } catch (error) { // API call fail hone par catch block execute hoga

//                 setError(error.message); // Error ka message state mein store kiya

//             } finally { // API successful ho ya fail, finally hamesha execute hota hai

//                 setLoading(false); // API request complete hone par loading band kar di

//             } // try-catch-finally block close kiya

//         } // fetchUsers function close kiya

//         fetchUsers(); // Function call karke API request start ki

//     }, []); // Empty dependency array ka matlab component mount hone par effect run hoga

//     if (loading) { // Check kiya ki API abhi data load kar rahi hai ya nahi

//         return <h2>Loading users...</h2>; // Loading ke dauran ye message show hoga

//     } // Loading condition close ki

//     if (error) { // Check kiya ki API call mein koi error aaya hai ya nahi

//         return <h2>{error}</h2>; // Error aane par error message show kiya

//     } // Error condition close ki

//     return ( // Component ka UI return kiya

//         <div> {/* Users list ke liye parent container */}

//             <h1>Users List</h1> {/* Page ka heading show kiya */}

//             {users.map((user) => ( // Har user ke liye alag UI element banaya

//                 <div key={user.id}> {/* Unique user ID ko React key ke roop mein use kiya */}

//                     <h3>{user.name}</h3> {/* User ka naam show kiya */}

//                     <p>{user.email}</p> {/* User ka email show kiya */}

//                 </div> // Ek user ka container close kiya

//             ))} {/* Map operation close kiya */}

//         </div> // Parent container close kiya

//     ); // UI return close kiya

// } // UserList component close kiya

// export default UserList; // Component ko doosri files mein import karne ke liye export kiya