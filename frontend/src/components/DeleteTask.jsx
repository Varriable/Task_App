import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { useNavigate } from 'react-router-dom';

export default function DeleteTask() {
    const navigate = useNavigate();
    const { id } = useParams();
    useEffect(() => {
        async function deleteTask() {
            try {
                const response = await fetch(`http://localhost:8000/api/tasks/${id}/`, {
                    method: "DELETE",
                    headers: {
                        "content-type": "application/json",
                        'Authorization' : `Bearer ${sessionStorage.getItem('access_token')}`
                    }
                });
                navigate('/');
            } catch (error) {
                console.error("Error:", error);
                alert(`Task deletion failed. Please try again. Error: ${error.message}`);
                navigate('/');
            }
        }
        deleteTask();

    }, [id]);

    return(
        <>
        <h1>Task Deleted Successfully</h1>
        </>
    );
}