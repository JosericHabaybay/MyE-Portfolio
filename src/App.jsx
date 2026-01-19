import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import OJT from './components/OJT'
import Certifications from './components/Certifications'
import Reflection from './components/Reflection'
import Resume from './components/Resume'
import Declaration from './components/Declaration'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <div className="app-root">
      <Header />
      <Home />
      <About />
      <Education />
      <Skills />
      <Projects />
      <OJT />
      <Certifications />
      <Reflection />
      <Resume />
      <Declaration />
      <Footer />
    </div>
  )
}

export default App
