import { useState,  useEffect} from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    async function fetchTask() {
      try {
        const response = await fetch(`http://localhost:8000/api/tasks/${id}/`, {
          method: "GET",
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
          },
        });
        const data = await response.json();
        setTitle(data.title);
        setDescription(data.description);
      } catch (error) {
        console.error("Error:", error);
        alert(
          `Failed to fetch task details. Please try again. Error: ${error.message}`
        );
      }
    }
    fetchTask();
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    async function editTask() {
      try {
        const response = await fetch(`http://localhost:8000/api/tasks/${id}/`, {
          method: "PATCH",
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
          },
          body: JSON.stringify({
            title,
            description,
          }),
        });
        const data = await response.json();
        navigate("/");
        alert("Task edited successfully");
      } catch (error) {
        console.error("Error:", error);
        alert(`Task editing failed. Please try again. Error: ${error.message}`);
      }
    }
    editTask();
  };

  return (
    <>
      <h1>Edit Task</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <label htmlFor="description">Description</label>
        <input
          type="text"
          id="description"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <button type="submit">Edit Task</button>
      </form>
    </>
  );
}
