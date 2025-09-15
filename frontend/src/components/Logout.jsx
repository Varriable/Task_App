import { useNavigate } from "react-router-dom";

export default function Logout(){
    const navigate = useNavigate();
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('refresh_token');
    alert("Logged out successfully");
    navigate('/login');
    
    return(
        <>
        <h1>Logging out...</h1>
        </>
    )
}