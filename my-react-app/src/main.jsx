
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Redux Provider import kar rahe hain
import { Provider } from "react-redux";

// Apna Redux Store import kar rahe hain
import { store } from "./app/store";

// Main App component import kar rahe hain
import App from "./App";

// HTML ke root element mein React application render kar rahe hain
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Provider poori application ko Redux Store provide karega */}
    <Provider store={store}>
      {/* Main App component render ho raha hai */}
      <App />
    </Provider>
  </StrictMode>
);
