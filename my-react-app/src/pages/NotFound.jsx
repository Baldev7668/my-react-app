// NotFound component unknown URL ke liye hai.
function NotFound() {

    // 404 page ka UI return kar rahe hain.
    return (

        // Error page ka container.
        <div>

            {/* Error heading show kar rahe hain. */}
            <h1>404 - Page Not Found</h1>

            {/* User ko batate hain ki requested page nahi mila. */}
            <p>The page you are looking for does not exist.</p>

        </div>
    );
}

// Component export kar rahe hain.
export default NotFound;