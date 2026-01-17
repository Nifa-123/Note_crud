
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Note from './pages/Note'

function App() {
  

  return (
    <>
   <Routes>
    <Route path='/' element={<Note/>}/>
    </Routes>   
    </>
  )
}

export default App
