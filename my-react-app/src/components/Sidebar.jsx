// function Sidebar() {
//   return <p>Dashboard | Profile | Documents</p>;
// }

// export default Sidebar;


// NavLink ko React Router se import kar rahe hain.
// NavLink page navigation ke liye hota hai aur active link ko identify bhi karta hai.
import { NavLink } from "react-router-dom";

// Sidebar naam ka component bana rahe hain.
function Sidebar() {

    // Component ka UI return kar rahe hain.
    return (

        // Sidebar ka main container hai.
        <div className="sidebar">

            {/* Dashboard ka navigation link hai. */}
            <NavLink to="/dashboard">
                Dashboard
            </NavLink>

            {/* Users page ka navigation link hai. */}
            <NavLink to="/dashboard/users">
                Users
            </NavLink>

            {/* Documents page ka navigation link hai. */}
            <NavLink to="/dashboard/documents">
                Documents
            </NavLink>

        </div>
    );
}

// Sidebar component ko doosri files mein use karne ke liye export kar rahe hain.
export default Sidebar;