
import useToggle from "../hooks/useToggle";

function PasswordInput() {

    const [showPassword, togglePassword] = useToggle(false);

    return (

        <div>

            <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
            />

            <button onClick={togglePassword}>
                {showPassword ? "Hide" : "Show"}
            </button>

        </div>

    );

}

export default PasswordInput;
