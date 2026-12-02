import { createContext, useContext, useState } from "react"; // Context aur state manage karne ke React hooks import kiye

const AuthContext = createContext(null); // Authentication data share karne ke liye context banaya

export function AuthProvider({ children }) { // Provider component banaya jo apne andar ke components ko auth data dega

    const [isAuthenticated, setIsAuthenticated] = useState(false); // Initially user ko logged out rakha

    const [user, setUser] = useState(null); // Logged-in user ki details store karne ke liye state banayi

    function login(email, password) { // Login function banaya jo email aur password receive karega

        if (email === "admin@example.com" && password === "123456") { // Demo credentials ko check kiya

            setIsAuthenticated(true); // Login successful hone par authentication status true kiya

            setUser({ email: email }); // Logged-in user ka email state mein store kiya

            return true; // Login successful hone ka result return kiya

        } // If condition close ki

        return false; // Credentials match nahi hue to login failed return kiya

    } // Login function close kiya

    function logout() { // Logout function banaya

        setIsAuthenticated(false); // User ka login status false kiya

        setUser(null); // User ki details clear kar di

    } // Logout function close kiya

    return ( // Provider ka UI return kiya

        <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}> {/* Ye values application ke child components ko available karayi */}

            {children} {/* Provider ke andar jo components hain unko render kiya */}

        </AuthContext.Provider> // Provider close kiya

    ); // Return close kiya

} // AuthProvider component close kiya

export function useAuth() { // Authentication context use karne ke liye custom hook banaya

    return useContext(AuthContext); // Current component ko context ki values return ki

} // useAuth function close kiya