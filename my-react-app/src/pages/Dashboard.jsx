// import { useAuth } from "../context/AuthContext"; // Login user aur logout function access karne ke liye custom hook import kiya

// function Dashboard() { // Dashboard component banaya

//     const { user, logout } = useAuth(); // Context se logged-in user aur logout function nikala

//     return ( // Dashboard ka UI return kiya

//         <div> {/* Dashboard ka parent container */}

//             <h1>Welcome to Dashboard</h1> {/* Dashboard heading show ki */}

//             <p>Logged in as: {user.email}</p> {/* Logged-in user ka email show kiya */}

//             <button onClick={logout}>Logout</button> {/* Click karne par logout function call hoga */}

//         </div> /* Dashboard ka parent container close kiya */

//     ); // Return close kiya

// } // Dashboard component close kiya

// export default Dashboard; // Dashboard component export kiya


// Dashboard page ka component bana rahe hain.
// function Dashboard() {

//     // Dashboard page ka UI return kar rahe hain.
//     return (

//         // Dashboard page ka main container.
//         <div>

//             {/* Page ka heading show kar rahe hain. */}
//             <h1>Dashboard</h1>

//             {/* Page ki information show kar rahe hain. */}
//             <p>Welcome to Tax Compass Admin Dashboard.</p>

//         </div>
//     );
// }

// // Component export kar rahe hain.
// export default Dashboard;


                               // Lazy loading Example


// Dashboard component define kar rahe hain
// function Dashboard() {
//   return (
//     <div>
//       {/* Dashboard ka heading show kar rahe hain */}
//       <h1>Dashboard Page</h1>

//       {/* Dashboard ka description show kar rahe hain */}
//       <p>Welcome to Admin Dashboard</p>
//     </div>
//   );
// }

// // Dashboard ko default export kar rahe hain
// export default Dashboard;


                               // error boundary Example


function Dashboard() {

  // Filhaal null value rakhi hai taaki error demonstrate kar saken
  const user = null;

  return (
    <div>
      {/* Dashboard ka heading show kar rahe hain */}
      <h1>Dashboard</h1>

      {/* User ka naam show karne ki koshish kar rahe hain */}
      <h2>Welcome, {user.name}</h2>
    </div>
  );
}

// Dashboard component export kar rahe hain
export default Dashboard;
