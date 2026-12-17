import {useState, useEffect} from 'react'
import'../CSS/Header.css'

function Header(){

    const today = new Date().toLocaleDateString("en-US",{
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
        return saved ? saved : "light";
    });

    useEffect (() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    },[theme])

    return(
        <header className="header">
            <h1>Welcome to TaskList</h1>
            <div className="rightHeader">
                <span className="date">{today}</span>
                <button className="themeBtn" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                    {theme === "light" ? "🌙" : "🔆"}
                </button>
            </div>
        </header>
    )
}

export default Header