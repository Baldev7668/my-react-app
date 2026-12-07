import { useState, useCallback } from "react";

// Reusable API Hook
function useApi() {
  // API loading state
  const [isLoading, setIsLoading] = useState(false);

  // API error state
  const [error, setError] = useState("");

  // API call execute karne wala function
// useCallback function ko unnecessary recreate hone se bachata hai
const execute = useCallback(async (apiFunction, ...args) => {
  try {
    setIsLoading(true);
    setError("");

    const response = await apiFunction(...args);

    return response;
  } catch (err) {
    setError(err.message || "Something went wrong");
    throw err;
  } finally {
    setIsLoading(false);
  }
}, []);

  // Component ko states aur function return karna
  return {
    isLoading,
    error,
    execute,
  };
}

export default useApi;