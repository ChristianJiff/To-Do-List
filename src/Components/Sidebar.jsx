import { NavLink } from 'react-router'
import '../CSS/Sidebar.css'
import pic from '../assets/pic.png'

function Sidebar(){
    return(
        <>
            <aside className="sidebar">
                <div className="user">
                    <img  src={pic} alt="pic" className="profile"/> 
                    <span className="name">Shush</span>
                </div>
                
                <nav className="nav">
                    <NavLink to="/" end className="navButton">Tasks</NavLink> 
                    <NavLink to="/completed" className="navButton">Completed</NavLink>
                </nav>
            </aside>
        </>
    );
}

export default Sidebar