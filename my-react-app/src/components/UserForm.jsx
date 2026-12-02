// import { useState } from "react"; // Form ki values aur messages store karne ke liye useState import kiya

// import { createUser } from "../services/userService"; // POST API function import kiya

// function UserForm() { // UserForm component banaya

//     const [name, setName] = useState(""); // Name input ki value store karne ke liye state

//     const [email, setEmail] = useState(""); // Email input ki value store karne ke liye state

//     const [message, setMessage] = useState(""); // API response ka message show karne ke liye state

//     const [loading, setLoading] = useState(false); // Form submit hone ke dauran loading manage karne ke liye state

//     async function handleSubmit(event) { // Form submit hone par execute hone wala async function

//         event.preventDefault(); // Form submit hone par browser ka default page reload rok diya

//         setLoading(true); // Request start hone par loading true kar di

//         setMessage(""); // Purana message clear kar diya

//         try { // POST request ko execute karne ke liye try block

//             const userData = { name, email }; // Input states se user ka data object banaya

//             const response = await createUser(userData); // Service function ko call karke user data send kiya

//             setMessage(`User created successfully. ID: ${response.id}`); // API response se mila user ID message mein show kiya

//             setName(""); // Successful submit ke baad name input clear kiya

//             setEmail(""); // Successful submit ke baad email input clear kiya

//         } catch (error) { // API request fail hone par catch block execute hoga

//             setMessage(error.message); // Error ka message screen par show kiya

//         } finally { // Request complete hone par finally execute hoga

//             setLoading(false); // Loading band kar di

//         } // try-catch-finally close kiya

//     } // handleSubmit function close kiya

//     return ( // Component ka UI return kiya

//         <div> {/* Form ka parent container */}

//             <h2>Create User</h2> {/* Form ka heading show kiya */}

//             <form onSubmit={handleSubmit}> {/* Submit par handleSubmit function call hoga */}

//                 <input // Name input field banayi
//                     type="text" // Input ka type text rakha
//                     placeholder="Enter name" // Input ke andar hint show ki
//                     value={name} // Input ko name state se connect kiya
//                     onChange={(event) => setName(event.target.value)} // User ke type karne par name state update ki
//                     required // Name empty hone par browser submit rokega
//                 />

//                 <br /> {/* Next field ko new line par dikhaya */}

//                 <input // Email input field banayi
//                     type="email" // Email format validate karne ke liye type email rakha
//                     placeholder="Enter email" // Input ke andar hint show ki
//                     value={email} // Input ko email state se connect kiya
//                     onChange={(event) => setEmail(event.target.value)} // User ke type karne par email state update ki
//                     required // Email empty hone par browser submit rokega
//                 />

//                 <br /> {/* Button ko new line par dikhaya */}

//                 <button type="submit" disabled={loading}> {/* Submit button ko loading ke dauran disable kiya */}

//                     {loading ? "Creating..." : "Create User"} {/* Loading true ho to Creating, warna Create User show kiya */}

//                 </button> {/* Submit button close kiya */}

//             </form> {/* Form close kiya */}

//             <p>{message}</p> {/* Success ya error message show kiya */}

//         </div> // Parent container close kiya

//     ); // Return close kiya

// } // UserForm component close kiya

// export default UserForm; // Component ko doosri files mein import karne ke liye export kiya