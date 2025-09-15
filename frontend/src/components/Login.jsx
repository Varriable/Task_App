import { useState } from "react";
import { useNavigate } from 'react-router-dom'

export default function Login(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) =>{
        e.preventDefault();

        async function loginUser(){
            try{
            const response = await fetch('http://localhost:8000/token/',{
                method: 'POST',
                headers:{
                    'content-type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    password
                }),                
            })
            const data = await response.json();
            sessionStorage.setItem('access_token', data.access)
            sessionStorage.setItem('refresh_token', data.refresh)
            navigate('/');

            }
            catch(error){
                console.error("Error:", error);
                alert(`Login failed. Please try again. Error: ${error.message}`);
            }
        }
        loginUser();
    }
    



    return(
        <>
            <h1>Login Page</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username</label>
                <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <br />
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <br />
                <button type="submit">Login</button>
            </form>

        </>
    )
}