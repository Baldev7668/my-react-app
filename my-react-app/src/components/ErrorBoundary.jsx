
import { Component } from "react";

// ErrorBoundary naam ka class component create kar rahe hain
class ErrorBoundary extends Component {

  // Constructor component ki initial state define karta hai
  constructor(props) {
    // Parent class Component ka constructor call kar rahe hain
    super(props);

    // Error Boundary ki initial state define kar rahe hain
    this.state = {
      hasError: false
    };
  }

  // Child component mein error aane par React is method ko call karta hai
  static getDerivedStateFromError(error) {
    // hasError true karne se fallback UI show hogi
    return {
      hasError: true
    };
  }

  // Error ki details log karne ke liye ye method use hota hai
  componentDidCatch(error, info) {
    // Actual error console mein show kar rahe hain
    console.error("Caught an error:", error);

    // Component ki error details console mein show kar rahe hain
    console.error("Error details:", info.componentStack);
  }

  // Component ka UI return karne ke liye render method use hota hai
  render() {

    // Agar child component mein error aaya hai
    if (this.state.hasError) {
      // Toh fallback UI show kar rahe hain
      return (
        <div>
          {/* User ko error message show kar rahe hain */}
          <h2>Something went wrong!</h2>

          {/* User ko retry karne ke liye message de rahe hain */}
          <p>Please try again later.</p>
        </div>
      );
    }

    // Agar error nahi hai toh normal child components show honge
    return this.props.children;
  }
}

// ErrorBoundary ko doosri files mein use karne ke liye export kar rahe hain
export default ErrorBoundary;
