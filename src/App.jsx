import { Route, Routes } from "react-router-dom";
import Login from "./auth/login";
import Signup from "./auth/signUp";
import AdminPanel from "./pages/AdminPanel";
import UserPanel from "./pages/UserPanel";
function App() {
  return (
    <Routes>
      <Route path="/home" element={<h1>Home</h1>} />
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/user" element={<UserPanel />} />
    </Routes>
  );
}
export default App;
