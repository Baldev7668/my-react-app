// Outlet current child route ka page render karega.
// useNavigate page change karne ke liye use hota hai.
// useLocation current URL ki information deta hai.
import { Outlet, useNavigate, useLocation } from "react-router-dom";

// Sidebar component import kar rahe hain.
import Sidebar from "../components/Sidebar";

// Existing authentication context ka custom hook import kar rahe hain.
import { useAuth } from "../context/AuthContext";

// DashboardLayout component bana rahe hain.
function DashboardLayout() {

    // AuthContext se logout function le rahe hain.
    const { logout } = useAuth();

    // Programmatically Login page par navigate karne ke liye.
    const navigate = useNavigate();

    // Current route ki information lene ke liye.
    const location = useLocation();

    // Logout button click hone par ye function chalega.
    function handleLogout() {

        // User ki authentication state false kar rahe hain.
        logout();

        // Logout ke baad Login page par bhej rahe hain.
        navigate("/login", { replace: true });
    }

    // Dashboard ka common layout return kar rahe hain.
    return (

        // Poore dashboard ka main container.
        <div className="dashboard-layout">

            {/* Dashboard ka sidebar show kar rahe hain. */}
            <Sidebar />

            {/* Main content area hai. */}
            <div className="main-content">

                {/* Common header hai jo har child page par dikhega. */}
                <header>

                    {/* Dashboard ka title show kar rahe hain. */}
                    <h2>Tax Compass Admin</h2>

                    {/* Logout button click hone par handleLogout chalega. */}
                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </header>

                {/* Current URL ka path display kar rahe hain. */}
                <p>Current Page: {location.pathname}</p>

                {/* Matching child route ka component yahan render hoga. */}
                <Outlet />

            </div>

        </div>
    );
}

// Component export kar rahe hain.
export default DashboardLayout;