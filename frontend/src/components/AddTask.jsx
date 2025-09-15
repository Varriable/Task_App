import { useState } from "react";
import { useNavigate } from 'react-router-dom'

export default function AddTask(){

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) =>{
        e.preventDefault();

        async function addTask(){
            try{
            const response = await fetch('http://localhost:8000/api/tasks/',{
                method: 'POST',
                headers:{
                    'content-type': 'application/json',
                    'Authorization' : `Bearer ${sessionStorage.getItem('access_token')}`
                },
                body: JSON.stringify({
                    title,
                    description
                }),                
            })
            const data = await response.json();
            navigate('/');
            alert("Task added successfully");

            }
            catch(error){
                console.error("Error:", error);
                alert(`Task addition failed. Please try again. Error: ${error.message}`);
            }
        }
        addTask();
    }
    



    return(
        <>
            <h1>Add Task</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input type="text" id="title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} />
                <br />
                <label htmlFor="description">Description</label>
                <input type="text" id="description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} />
                <br />
                <button type="submit">Add Task</button>
            </form>

        </>
    )   
}