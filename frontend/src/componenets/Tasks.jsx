export default function Tasks(){
    
    const [tasks, setTasks] = useState([])
    
    useEffect(() => {
    async function fetchTasks(){
        try{
            const response = await fetch('http://localhost:8000/tasks/',{
                method: 'GET',
                headers:{
                    'content-type': 'application/json',
                    'Authorization' : `bearer ${sessionStorage.getItem('access_token')}`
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

    return(
        <>
            <h1>All Tasks</h1>
            <ul>
                {tasks.map((task)=>
                    <li key={task.id} onClick={handleClick}>{task.title}</li>

                )}
            </ul>
        
        </>
    )
}