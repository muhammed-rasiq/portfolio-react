import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Header from './components/Header'
import Footer from './components/Footer'
import Projects from './pages/Projects'
import Contact from './pages/Contact'


function App() {
  
  return (
    <>
    <Header/>
      <Routes>
        <Route path='' element={<Home/>}/>
        <Route path='about' element={<About/>}/>
        <Route path='project' element={<Projects/>}/>
        <Route path='contact' element={< Contact/>}/>

      </Routes>
      <Footer/>
    </>
  )
}

export default App
