// Important rule: React component ke naam ka first letter capital hona chahiye.
// function App() {
//   const userName = "Baldev";
//   const userRole = "Professional";
//   const totalDocuments = 20;
//   const totalConversations = 8;

//   return (
//     <div>
//       <h1>Tax Compass Dashboard</h1>

//       <h2>Welcome, {userName}</h2>

//       <p>Role: {userRole}</p>

//       <p>Total Documents: {totalDocuments}</p>

//       <p>Total Conversations: {totalConversations}</p>

//       <button>View Documents</button>
//     </div>
//   );
// }

// export default App;

// React mein hum JavaScript function se component bana sakte hain.

// function Header() {
//   return (
//     <h1>Welcome to Tax Compass</h1>
//   );
// }

// export default Header;

// import Header from "./components/Header";

// function App() {
//   return (
//     <div>
//       <Header />
//       <p>This is my dashboard.</p>
//     </div>
//   );
// }

// export default App;


// 5. Components ke andar components use karna

// import Header from "./components/Header";
// import Sidebar from "./components/Sidebar";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     <div>
//       <Header />

//       <Sidebar />

//       <h2>Welcome to Dashboard</h2>

//       <Footer />
//     </div>
//   );
// }

// export default App;


// Props kya hote hain?
// Props ka full form hai Properties.

// Simple language mein, Props ki help se hum ek component se doosre component ko data bhej sakte hain.

// Example:

// Maan lo Tax Compass dashboard mein 3 users ki information show karni hai:
// - Baldev – Professional
// - Rahul – Admin
// - Amit – Client

// Props kaise pass karte hain?

// import UserCard from "./components/UserCard";

// function App() {
//   return (
//     <div>
//       <UserCard name="Baldev" role="Professional" />

//       <UserCard name="Rahul" role="Admin" />

//       <UserCard name="Amit" role="Client" />
//     </div>
//   );
// }

// export default App;


// Yahan:
// <UserCard name="Baldev" role="Professional" />


// Hum UserCard component ko do Props bhej rahe hain:
// - name
// - role
// Lekin abhi ek important kaam baaki hai: UserCard.jsx mein in Props ko receive kaise karenge?


// Props receive kaise karte hain?
// React component ke function ke andar hum props parameter receive kar sakte hain.

// UserCard.jsx


// function UserCard(props) {
//   return (
//     <div>
//       <h2>{props.name}</h2>
//       <p>{props.role}</p>
//     </div>
//   );
// }

// export default UserCard;



// Line 1:
// function UserCard(props) {


// Yahan props ek parameter hai.

// React component ko jo Props bheje gaye hain, wo is parameter ke andar receive hote hain.



// import UserCard from "./components/UserCard";

// function App() {
//   return (
//     <div>
//       <UserCard
//         name="Baldev"
//         age={25}
//         isActive={true}
//         skills={["React", "JavaScript", "Node.js"]}
//       />
//     </div>
//   );
// }

// export default App;



// defferent data type example



// import UserCard from "./components/UserCard";

// function App() {
//   return (
//     <div>
//       <UserCard
//         name="Baldev"
//         role="Professional"
//         age={24}
//         isActive={true}
//         skills={["React", "JavaScript", "Node.js"]}
//       />

//       <UserCard
//         name="Rahul"
//         role="Admin"
//         age={20}
//         isActive={true}
//         skills={["Python", "Django", "PostgreSQL"]}
//       />

//       <UserCard
//         name="Amit"
//         role="Client"
//         age={22}
//         isActive={false}
//         skills={["HTML", "CSS", "JavaScript"]}
//       />
//     </div>
//   );
// }

// export default App;

// State aur useState Hook Example


// import { useState } from "react";

// function App() {

//   const [count, setCount] = useState(0);

//   function increase() {
//     setCount(count + 1);
//   }

//   return (
//     <div>
//       <h1>Counter: {count}</h1>

//       <button onClick={increase}>
//         Increase
//       </button>
//     </div>
//   );
// }

// export default App;

// Line 1:
// import { useState } from "react";


// React se useState Hook import kiya.

// Kyunki hum apne component mein State use karne wale hain.

// Line 2:
// function App() {


// Humara React component.


// Line 3:
// const [count, setCount] = useState(0);


// Ye sabse important line hai.

// Isko tod kar samjho:
// - useState(0) – State ki initial value 0 set karta hai.
// - count – Current value ko access karne ke liye.
// - setCount – Current value update karne ke liye.
// Yahan JavaScript Array Destructuring ka use ho raha hai.

// Line 4–6:
// function increase() {
//   setCount(count + 1);
// }


// Line 7:
// <h1>Counter: {count}</h1>


// Yahan hum current State ko UI mein show kar rahe hain.

// Line 8–10:
// <button onClick={increase}>
//   Increase
// </button>


// Button click hone par increase function execute hoga.

// Aur State update hote hi React component ko dobara render karega.




// import { useState } from "react";

// function App() {

//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div>
//       <input
//         type={showPassword ? "text" : "password"}
//       />

//       <button onClick={() => setShowPassword(!showPassword)}>
//         Show / Hide
//       </button>
//     </div>
//   );
// }

// export default App;



// Yahan:
// - Initially false hai, toh password hidden rahega.
// - Button click par !showPassword execute hoga.
// - false true banega.
// - Input ka type password se text ho jayega.
// - Dobara click karne par true false ho jayega.
// Yahan humne JavaScript ka logical NOT operator ! use kiya hai.


// complate code example


// import React, { useState } from 'react';

// function App() {

//   // Counter State
//   const [count, setCount] = useState(0);

//   // Login State
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Increase Counter
//   const handleIncrease = () => {
//     setCount(count + 1);
//   };

//   // Decrease Counter
//   const handleDecrease = () => {
//     setCount(count - 1);
//   };

//   // Reset Counter
//   const handleReset = () => {
//     setCount(0);
//   };

//   // Login / Logout
//   const handleLoginLogout = () => {
//     setIsLoggedIn(!isLoggedIn);
//   };

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px' }}>

//       <h1>Counter Application</h1>

//       <h2>Count: {count}</h2>

//       <button onClick={handleIncrease}>
//         Increase
//       </button>

//       <button onClick={handleDecrease}>
//         Decrease
//       </button>

//       <button onClick={handleReset}>
//         Reset
//       </button>

//       <hr />

//       <h1>Login / Logout Application</h1>

//       <h2>
//         {isLoggedIn ? 'Welcome User!' : 'Please Login'}
//       </h2>

//       <button onClick={handleLoginLogout}>
//         {isLoggedIn ? 'Logout' : 'Login'}
//       </button>

//     </div>
//   );
// }

// export default App;


// Event Handling


// function App() {

//     function handleClick() {
//         alert("Button Clicked!");
//     }

//     return (
//         <div>
//             <h1>React Events</h1>

//             <button onClick={handleClick}>
//                 Click Me
//             </button>

//         </div>
//     );
// }

// export default App;



// Function ko arguments kaise pass karte hain?
// Maan lo humein button click hone par kisi user ka naam show karna hai.

// function App() {

//     function handleClick(name) {
//         alert("Hello " + name);
//     }

//     return (
//         <div>
//             <button onClick={() => handleClick("Baldev")}>
//                 Click Me
//             </button>
//         </div>
//     );
// }

// export default App;




// ** onChange Event kya hota hai?



// import { useState } from "react";

// function App() {

//     const [name, setName] = useState("");

//     return (
//         <div>

//             <h2>Enter Your Name</h2>

//             <input
//                 type="text"
//                 value={name}
//                 onChange={(event) => setName(event.target.value)}
//                 placeholder="Enter your name"
//             />

//             <h3>Your Name: {name}</h3>

//         </div>
//     );
// }

// export default App;


// // onSubmit Event kya hota hai?
// Jab user kisi form ko submit karta hai, tab onSubmit event execute hota hai.

// import { useState } from "react";

// function App() {

//     const [email, setEmail] = useState("");

//     function handleSubmit(event) {

//         event.preventDefault();

//         alert("Email: " + email);

//     }

//     return (
//         <div>

//             <h2>Login Form</h2>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="email"
//                     value={email}
//                     onChange={(event) => setEmail(event.target.value)}
//                     placeholder="Enter Email"
//                 />

//                 <button type="submit">
//                     Login
//                 </button>

//             </form>

//         </div>
//     );
// }

// export default App;


// complete example 

// import { useState } from "react";

// function App() {

//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     function handleLogin(event) {

//         event.preventDefault();

//         alert(
//             "Email: " + email +
//             "\nPassword: " + password
//         );

//     }

//     return (
//         <div>

//             <h1>Tax Compass Login</h1>

//             <form onSubmit={handleLogin}>

//                 <input
//                     type="email"
//                     value={email}
//                     onChange={(event) => setEmail(event.target.value)}
//                     placeholder="Enter Email"
//                 />

//                 <br /><br />

//                 <input
//                     type="password"
//                     value={password}
//                     onChange={(event) => setPassword(event.target.value)}
//                     placeholder="Enter Password"
//                 />

//                 <br /><br />

//                 <button type="submit">
//                     Login
//                 </button>

//             </form>

//         </div>
//     );
// }

// export default App;




// import React, { useState } from 'react';

// function App() {

//   // Form States
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // Form Submit Function
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     alert('Registration Successful');
//   };

//   return (
//     <div style={{
//       textAlign: 'center',
//       marginTop: '50px'
//     }}>

//       <h1>User Registration Form</h1>

//       <form onSubmit={handleSubmit}>

//         {/* Name Input */}
//         <div>
//           <input
//             type="text"
//             placeholder="Enter your name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </div>

//         {/* Live Name Display */}
//         <h3>Name: {name}</h3>

//         {/* Email Input */}
//         <div>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>

//         {/* Password Input */}
//         <div>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </div>

//         <br />

//         {/* Submit Button */}
//         <button type="submit">
//           Register
//         </button>

//       </form>

//     </div>
//   );
// }

// export default App;



/// list example 

// function App() {

//     const users = [
//         "Baldev",
//         "Rahul",
//         "Amit",
//         "Rohit"
//     ];

//     return (
//         <div>

//             <h1>Users List</h1>

//             {users.map((user, index) => {
//                 return (
//                     <p>
//                         {index + 1}. {user}
//                     </p>
//                 );
//             })}

//         </div>
//     );

// }

// export default App;


// import DocumentCard from "./components/DocumentCard";

// import DocumentCard from "./components/DocumentCard";

// function App() {

//     const documents = [
//         {
//             id: 1,
//             name: "Income Tax Return",
//             status: "Completed",
//             type: "PDF"
//         },
//         {
//             id: 2,
//             name: "Trust Document",
//             status: "Pending",
//             type: "DOCX"
//         },
//         {
//             id: 3,
//             name: "Bank Statement",
//             status: "Under Review",
//             type: "PDF"
//         }
//     ];

//     return (
//         <div>

//             <h1>My Documents</h1>

//             {documents.map((document) => (

//                 <DocumentCard
//                     key={document.id}
//                     name={document.name}
//                     status={document.status}
//                     type={document.type}
//                 />

//             ))}

//         </div>
//     );

// }

// export default App;


// Forms and Controlled Components


// import { useState } from "react";

// function App() {

//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         password: "",
//         role: "client",
//         accepted: false
//     });

//     function handleChange(event) {

//         const { name, value, type, checked } = event.target;

//         setFormData((prev) => ({
//             ...prev,
//             [name]: type === "checkbox" ? checked : value
//         }));

//     }

//     function handleSubmit(event) {

//         event.preventDefault();

//         if (formData.name.trim() === "") {
//             alert("Please enter your name");
//             return;
//         }

//         if (formData.email.trim() === "") {
//             alert("Please enter your email");
//             return;
//         }

//         if (formData.password.length < 6) {
//             alert("Password must be at least 6 characters");
//             return;
//         }

//         if (!formData.accepted) {
//             alert("Please accept Terms and Conditions");
//             return;
//         }

//         alert("Registration form submitted!");

//         console.log({
//             name: formData.name,
//             email: formData.email,
//             role: formData.role
//         });

//     }

//     return (
//         <div>

//             <h2>Tax Compass Registration</h2>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="name"
//                     placeholder="Enter Name"
//                     value={formData.name}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Enter Email"
//                     value={formData.email}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Enter Password"
//                     value={formData.password}
//                     onChange={handleChange}
//                 />

//                 <br /><br />

//                 <label>Select Role:</label>

//                 <select
//                     name="role"
//                     value={formData.role}
//                     onChange={handleChange}
//                 >
//                     <option value="client">Client</option>
//                     <option value="professional">Professional</option>
//                     <option value="admin">Admin</option>
//                 </select>

//                 <br /><br />

//                 <label>
//                     <input
//                         type="checkbox"
//                         name="accepted"
//                         checked={formData.accepted}
//                         onChange={handleChange}
//                     />

//                     Accept Terms and Conditions
//                 </label>

//                 <br /><br />

//                 <button type="submit">
//                     Register
//                 </button>

//             </form>

//         </div>
//     );
// }

// export default App;


                                          //Context API


// import { UserContext } from "./context/UserContext";

// function App() {

//     const user = {
//         name: "Baldev",
//         role: "Professional"
//     }; /// Yahan user ka data object banaya.

//     return (

//         <UserContext.Provider value={user}>

//             <Dashboard />

//         </UserContext.Provider>

//     );

// }

// export default App;

// <UserContext.Provider value={user}>


// Iska matlab:
// - UserContext.Provider components ko Context provide karega.
// - value={user} ke through hum user ka data share kar rahe hain.

// <Dashboard />


// Dashboard aur uske andar render hone wale components is Context ko access kar sakte hain.

// Provider ke andar jo components hain, wahi us Context ki value access kar sakte hain.

//Hooks 


// import Counter from "./components/Counter";

// function App() {

//     return (

//         <div>

//             <h1>Custom Hooks Example</h1>

//             <Counter />

//         </div>

//     );

// }

// export default App;


// ek componenet ke andar custom hook double baar use krna 



// import Counter from "./components/Counter";

// function App() {

//     return (

//         <div>

//             <h1>Tax Compass Dashboard</h1>

//             <h2>Documents Counter</h2>
//             <Counter />

//             <hr />

//             <h2>Notifications Counter</h2>
//             <Counter />

//         </div>

//     );

// }

// export default App;


// import PasswordInput from "./components/PasswordInput";

// function App() {

//     return (

//         <div>

//             <h1>Login Form</h1>

//             <PasswordInput />

//         </div>

//     );

// }

// export default App;


// import UserList from "./components/UserList";

// function App() {

//     return (

//         <div>

//             <UserList />

//         </div>

//     );

// }

// export default App;


// Axios Example

// import UserList from "./components/UserList"; // UserList component import kiya

// function App() { // Main App component banaya

//     return ( // App ka UI return kiya

//         <div> {/* Main parent container */}

//             <UserList /> {/* Users list component screen par render kiya */}

//         </div> // Parent container close kiya

//     ); // Return close kiya

// } // App component close kiya

// export default App; // App component export kiya


// import UserList from "./components/UserList"; // Users list component import kiya

// import UserForm from "./components/UserForm"; // User create form component import kiya

// function App() { // Main App component banaya

//     return ( // App ka UI return kiya

//         <div> {/* Main parent container */}

//             <UserForm /> {/* Naya user create karne ka form show kiya */}

//             <hr /> {/* Form aur users list ke beech divider lagaya */}

//             <UserList /> {/* API se users ki list show ki */}

//         </div> // Parent container close kiya

//     ); // Return close kiya

// } // App component close kiya

// export default App; // App component export kiya


// Routing Example

// import { BrowserRouter, Routes, Route } from "react-router-dom"; // Routing components import kiye

// import Navbar from "./components/Navbar"; // Navbar component import kiya

// import Home from "./pages/Home"; // Home page import kiya

// import About from "./pages/About"; // About page import kiya

// import Dashboard from "./pages/Dashboard"; // Dashboard page import kiya

// import Users from "./pages/Users"; // Users page import kiya

// import NotFound from "./pages/NotFound"; // 404 page import kiya

// import UserDetails from "./pages/UserDetails"; // User details page import kiya

// function App() { // Main App component banaya

//     return ( // UI return kiya

//         <BrowserRouter> {/* Application ko routing support diya */}

//             <Navbar /> {/* Har page par Navbar show hoga */}

//             <Routes> {/* URL ke according page select karenge */}

//                 <Route path="/" element={<Home />} /> {/* Home page route */}

//                 <Route path="/about" element={<About />} /> {/* About page route */}

//                 <Route path="/dashboard" element={<Dashboard />} /> {/* Dashboard route */}

//                 <Route path="/users" element={<Users />} /> {/* Users route */}

//                 <Route path="/users/:id" element={<UserDetails />} /> {/* User details route */}

//                 <Route path="*" element={<NotFound />} /> {/* Unknown URL ke liye 404 route */}

//             </Routes> {/* Routes close kiye */}

//         </BrowserRouter> 

//     ); // Return close kiya

// } // App component close kiya

// export default App; // App export kiya

// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // Routing aur redirect ke components import kiye

// import { AuthProvider } from "./context/AuthContext"; // Puri application ko authentication context provide karne ke liye provider import kiya

// import ProtectedRoute from "./components/ProtectedRoute"; // Protected pages ko secure karne wala component import kiya

// import Login from "./pages/Login"; // Login page import kiya

// import Dashboard from "./pages/Dashboard"; // Dashboard page import kiya

// function App() { // Main App component banaya

//     return ( // Application ka UI return kiya

//         <BrowserRouter> {/* Application mein browser-based routing enable ki */}

//             <AuthProvider> {/* Saare routes ko authentication context available karaya */}

//                 <Routes> {/* Application ke routes define karne ke liye container banaya */}

//                     <Route path="/login" element={<Login />} /> {/* /login URL par Login page show hoga */}

//                     <Route
//                         path="/dashboard"
//                         element={
//                             <ProtectedRoute>
//                                 <Dashboard />
//                             </ProtectedRoute>
//                         }
//                     /> {/* Dashboard ko ProtectedRoute ke andar rakha */}

//                     <Route path="/" element={<Navigate to="/login" replace />} /> {/* Root URL par Login page par redirect kiya */}

//                     <Route path="*" element={<Navigate to="/login" replace />} /> {/* Unknown URL ko Login page par redirect kiya */}

//                 </Routes> {/* Saare routes close kiye */}

//             </AuthProvider> {/* Authentication provider close kiya */}

//         </BrowserRouter> /* Browser router close kiya */

//     ); // Return close kiya

// } // App component close kiya

// export default App; // App component export kiya



// import Counter from "./features/counter/Counter";

// // Main application component
// function App() {
//   return (
//     <div>
//       {/* Application ka heading show kar rahe hain */}
//       <h1>Redux Toolkit Learning</h1>

//       {/* Counter component ko application mein show kar rahe hain */}
//       <Counter />
//     </div>
//   );
// }

// // App component export kar rahe hain
// export default App;

// Lazy Loading Example


import { lazy, Suspense } from "react";

// React Router ke required components import kar rahe hain
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Dashboard ko lazy load karne ke liye define kar rahe hain
const Dashboard = lazy(() => import("./pages/Dashboard"));

// Users page ko lazy load karne ke liye define kar rahe hain
const Users = lazy(() => import("./pages/Users"));

// Documents page ko lazy load karne ke liye define kar rahe hain
const Documents = lazy(() => import("./pages/Documents"));

// Settings page ko lazy load karne ke liye define kar rahe hain
const Settings = lazy(() => import("./pages/Settings"));

// Main App component define kar rahe hain
function App() {
  return (
    // Application ke routes manage karne ke liye BrowserRouter use kar rahe hain
    <BrowserRouter>
      <div>
        {/* Navigation links show kar rahe hain */}
        <nav>
          <Link to="/">Dashboard</Link>{" "}
          <Link to="/users">Users</Link>{" "}
          <Link to="/documents">Documents</Link>{" "}
          <Link to="/settings">Settings</Link>
        </nav>

        {/* Lazy-loaded pages ke liye loading fallback provide kar rahe hain */}
        <Suspense fallback={<h2>Page Loading...</h2>}>

          {/* Application ke routes define kar rahe hain */}
          <Routes>

            {/* Dashboard route define kar rahe hain */}
            <Route path="/" element={<Dashboard />} />

            {/* Users route define kar rahe hain */}
            <Route path="/users" element={<Users />} />

            {/* Documents route define kar rahe hain */}
            <Route path="/documents" element={<Documents />} />

            {/* Settings route define kar rahe hain */}
            <Route path="/settings" element={<Settings />} />

          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

// App component export kar rahe hain
export default App;
