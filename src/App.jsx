
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import {Routes, Route} from 'react-router-dom'
import { Navbar } from './components/Navbar.jsx'
import { Banner } from './components/pages/About/Banner.jsx'
import { Project } from './components/pages/Projects/Project.jsx'
import { Contact } from './components/pages/Contact/Contact.jsx'
import { Footer } from './components/Footer.jsx'
import { Skill } from './components/pages/Skills/Skill.jsx';

function App() {

  return (
    <>
    <Navbar/>
    <Routes>
        <Route path="/" element={<Banner/>}/>
        <Route path="/projects" element={<Project />}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/skills" element={<Skill/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App;
