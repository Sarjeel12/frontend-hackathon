import supabase from "../config/supabase.config";
import { useNavigate } from "react-router-dom";

function AdminPanel() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            alert("Error logging out: " + error.message);
            return;
        }
        navigate("/");
    };

    return (
        <div>
            <h1>Admin Panel</h1>
            <p>Welcome, Admin!</p>
            <button onClick={handleLogout} style={{ padding: "10px 20px", marginTop: "20px" }}>
                Logout
            </button>
        </div>
    );
}

export default AdminPanel;
