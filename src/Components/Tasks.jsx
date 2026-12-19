import React, {useState, useEffect} from 'react'
import '../CSS/Tasks.css'
import {Trash, Undo2, CircleCheck, CircleX} from "lucide-react";

function Tasks({tab}){

    const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
    });

    const [newTask, setNewTask] = useState("");
    const [newDeadline, setNewDeadline] = useState("")
    const [newTime, setNewTime] = useState("")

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

    function formatTime(time) {
    if (!time) return "";

    const [hours, minutes] = time.split(":");

    const date = new Date();
    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}

    function addTask(){
    if(newTask.trim() !== ""){
        setTasks(t => [...t, {id: Date.now(), text: newTask, time: newTime, deadline: newDeadline || (newTime ? new Date().toLocaleDateString("en-CA") : ""), done: false, description: ""}]);
        setNewTask("");
        setNewDeadline("");
        setNewTime("");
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

    function updateDesc(id, value){
        setTasks(tasks.map(task => task.id === id ? {...task, description: value} : task));
    }

    const visibleTasks = tasks.filter(task => tab === "completed" ? task.done : !task.done );

    const count = visibleTasks.length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const now = new Date();


    return(
        <div className="to-do-container">
            <div className="title-row">
                <h1 className="to-do">To-Do-List</h1>
                <span className="counter">{tab === "completed" ? "Tasks completed:" : "Tasks to do:"} {count}</span>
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
                    className={newDeadline ? "dates" : "dates blank"}
                    type="date"
                    onChange={(e) => setNewDeadline (e.target.value)}
                    value={newDeadline}/>   

                <input
                    className={newTime ? "dates" : "dates blank"}
                    type="time"
                    onChange={(e) => setNewTime (e.target.value)}
                    value={newTime}
                    />

            <button className="add-button" onClick={addTask}>Add task</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Description</th>
                        <th>Deadline</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {visibleTasks.map((task) => {
                        const overdue = task.deadline && new Date(task.deadline + "T" + (task.time || "23:59")) < now && !task.done;
                    return (
                    <tr key={task.id}>
                        <td className={overdue ? "tsk-overdue" : "tsk"}>{task.text}</td>
                        <td>
                            <textarea 
                            rows = {2}
                            className="description" 
                            value={task.description || ""}
                            placeholder="Enter description" 
                            onChange={(e) => updateDesc(task.id, e.target.value)} 
                            style={{fontSize: (task.description || "").length > 33 ? "1.3rem" : "1.3rem"}}
                            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), e.target.blur())}/>
                        </td>
                        <td className={overdue ? "dl-overdue" : "dl"}>
                            <div className="deadlines">
                                <span>{task.deadline || "No deadline"}</span>
                                {task.time ? <span className="time">{formatTime(task.time)}</span> : null}
                            </div>
                        </td>
                        <td>
                            {tab === "completed" ? (<button className="undo-button" onClick={() => doneTask(task.id)}><Undo2/>Undo</button>) 
                            : (<button className="done-button" onClick={() => doneTask(task.id)}><CircleCheck/>Done</button>)}
                            {tab === "completed" ? (<button className="clear-button" onClick={() => deleteTask(task.id)}><Trash/>Clear</button>) 
                            : (<button className="delete-button" onClick={() => deleteTask(task.id)}><CircleX/>Delete</button>)}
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