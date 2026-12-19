import React, {useState, useEffect} from 'react'
import { NavLink } from 'react-router'
import '../CSS/Sidebar.css'
import pic from '../assets/pic.png'
import {List, ListChecks} from "lucide-react";

function Sidebar(){
    const [name, setName] = useState(localStorage.getItem('name') || 'Name')
    useEffect(() => {localStorage.setItem('name', name)}, [name])

    const[image, setImage] = useState(localStorage.getItem('image') || pic)
    useEffect(() => {localStorage.setItem('image', image)}, [image])

    function handleImage(e){
        const file = e.target.files[0]
        const reader = new FileReader()
        reader.onload = () => setImage(reader.result)
        reader.readAsDataURL(file)
    }

    return(
        <>
            <aside className="sidebar">
                <div className="user">
                    <label>
                        <img  src={image} alt="pic" className="profile"/> 
                        <input type="file" accept="image/*" onChange={handleImage} hidden/>
                    </label>
                    <input className="name" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}/>
                </div>
                
                <nav className="nav">
                    <NavLink to="/" end className="navButton"><List/>Tasks</NavLink> 
                    <NavLink to="/completed" className="navButton"><ListChecks/>Completed</NavLink>
                </nav>
            </aside>
        </>
    );
}

export default Sidebar