import { useParams } from "react-router-dom"; // URL parameters read karne ke liye useParams import kiya

function UserDetails() { // UserDetails component banaya

    const { id } = useParams(); // URL se dynamic id value nikali

    return ( // UI return kiya

        <div> {/* User details ka parent container */}

            <h1>User Details</h1> {/* Page heading show ki */}

            <p>User ID: {id}</p> {/* URL se mili ID show ki */}

        </div> /* Parent container close kiya */

    ); // Return close kiya

} // Component close kiya

export default UserDetails; // Component export kiya