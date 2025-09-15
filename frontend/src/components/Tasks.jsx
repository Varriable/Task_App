import { useEffect } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Tasks(){
    
    const [tasks, setTasks] = useState([])
    const navigate = useNavigate();
    
    useEffect(() => {
    async function fetchTasks(){
        try{
            const response = await fetch('http://localhost:8000/api/tasks/',{
                method: 'GET',
                headers:{
                    'content-type': 'application/json',
                    'Authorization' : `Bearer ${sessionStorage.getItem('access_token')}`
                }
            })
            const data = await response.json();
            setTasks(data)
        }catch(error){
            console.error("Error:", error);
            alert(`Failed to fetch tasks. Please try again. Error: ${error.message}`);
        }
    }
    fetchTasks();
    },[])

    const handleClick = (id) =>{
        navigate(`/edit-task/${id}`);
    }
    const handleDelete = (id) =>{
        navigate(`/delete-task/${id}`);
    }

    return(
        <>
            <h1>All Tasks</h1>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <span
                            onClick={() => handleClick(task.id)}
                            style={{ cursor: 'pointer', marginRight: 8 }}
                        >
                            {task.title}
                        </span>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(task.id);
                            }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </>
    )
}