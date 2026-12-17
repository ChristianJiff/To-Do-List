import React, {useState, useEffect} from 'react'
import '../CSS/Tasks.css'

function Tasks({tab}){

    const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
    });

    const [newTask, setNewTask] = useState("");
    const [newDeadline, setNewDeadline] = useState("")

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function handleInput(event){
        setNewTask(event.target.value);
    }

    function handleKeyDown(event){
        if (event.key === "Enter"){
            addTask();
        }
    }

    function addTask(){
    if(newTask.trim() !== ""){
        setTasks(t => [...t, {id: Date.now(), text: newTask, deadline: newDeadline, done: false}]);
        setNewTask("");
        setNewDeadline("");
        }
    }

    function deleteTask(id){
        const updatedTask = tasks.filter(task => task.id !== id);
        setTasks(updatedTask);
    }

    function doneTask(id){
        const completedTask = tasks.map(task => {
            if (task.id === id){
                return {...task, done : !task.done};
            }

        return task;
        });
        setTasks(completedTask);
    }

    const visibleTasks = tasks.filter(task => tab === "completed" ? task.done : !task.done );

    const count = visibleTasks.length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);



    return(
        <div className="to-do-container">
            <div className="title-row">
                <h1 className="to-do">To-Do-List</h1>
                <span className="counter">Tasks to do: {count}</span>
            </div>
            <div>
            <div className="input-container">
                <input 
                className="input"
                type="text" 
                onChange={handleInput}
                onKeyDown={handleKeyDown} 
                value={newTask} 
                placeholder="Enter a task.."/>

                <input
                    className="dates"
                    type="date"
                    onChange={(e) => setNewDeadline (e.target.value)}
                    value={newDeadline}/>

            <button className="add-button" onClick={addTask}>Add</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Deadline</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {visibleTasks.map((task) => {
                        const overdue = task.deadline && new Date(task.deadline + "T00:00:00") < today && !task.done;
                    return (
                    <tr key={task.id}>
                        <td className="tsk">{task.text}</td>
                        <td className={overdue ? "dl-overdue" : "dl"}>{task.deadline || "No deadline"}</td>
                        <td>
                            {tab === "completed" ? (<button className="clear-button" onClick={() => deleteTask(task.id)}>Clear</button>) 
                            : (<button className="done-button" onClick={() => doneTask(task.id)}>Done</button>)}
                            {tab === "completed" ? (<button className="undo-button" onClick={() => doneTask(task.id)}>Undo</button>) 
                            : (<button className="delete-button" onClick={() => deleteTask(task.id)}>Delete</button>)}
                        </td>
                    </tr>)})}
                </tbody>
            </table>
            {count === 0 && <p className="empty">Nothing here yet!</p>}
            </div>
        </div>
    )
}
export default Tasks