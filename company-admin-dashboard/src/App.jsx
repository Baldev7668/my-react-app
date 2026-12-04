// React Router ki required functionality import kar rahe hain
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Dashboard layout import kar rahe hain
import DashboardLayout from "./layouts/DashboardLayout";

// Saare pages import kar rahe hain
import Dashboard from "./features/dashboard/pages/Dashboard";
import Users from "./features/users/pages/Users";
import Documents from "./features/documents/pages/Documents";
import Settings from "./features/settings/pages/Settings";

function App() {
  return (
    // BrowserRouter poori application mein routing enable karta hai
    <BrowserRouter>
      {/* Routes ke andar hum apne saare routes define karte hain */}
      <Routes>
        {/* Root URL open hone par Dashboard par bhej do */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Ye parent route common DashboardLayout provide karega */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* /dashboard par Dashboard page dikhega */}
          <Route index element={<Dashboard />} />

          {/* /dashboard/users par Users page dikhega */}
          <Route path="users" element={<Users />} />

          {/* /dashboard/documents par Documents page dikhega */}
          <Route path="documents" element={<Documents />} />

          {/* /dashboard/settings par Settings page dikhega */}
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;