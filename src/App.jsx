import {Routes, Route} from 'react-router'
import './App.css'
import Tasks from './Components/Tasks'
import Header from './Components/Header'
import Sidebar from './Components/Sidebar'

function App() {
  return(
    <div className="app">

      <Sidebar/>
      
      <div className="right">   
        <Header/>
        <Routes>
          <Route path="/" element={<Tasks tab="alltasks"/>} />
          <Route path="/completed" element={<Tasks tab="completed"/>} />
        </Routes>
      </div>  
    </div>
  )
}

export default App
