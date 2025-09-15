import { useState } from "react";
import { useNavigate } from 'react-router-dom'

export default function AddTask(){

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();


    useEffect(() => {
    async function fetchTask(){
        try{
            const response = await fetch('http://localhost:8000/tasks/',{
                method: 'GET',
                headers:{
                    'content-type' : 'application/json',
                    'Authorization' : `bearer ${sessionStorage.getItem('access_token')}`
                }

            })
            const data = await response.json();
            setTitle(data.title);
            setDescription(data.description);
        }catch(error){
            console.error("Error:", error);
            alert(`Failed to fetch task details. Please try again. Error: ${error.message}`);
        }
        fetchTask();
    }
    }, [])


    const handleSubmit = (e) =>{
        e.preventDefault();

        async function editTask(){
            try{
            const response = await fetch('http://localhost:8000/tasks/',{
                method: 'PATCH',
                headers:{
                    'content-type': 'application/json',
                    'Authorization' : `bearer ${sessionStorage.getItem('access_token')}`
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