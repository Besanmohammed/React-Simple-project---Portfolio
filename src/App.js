import Service from './Service'
import Education from './Education';
import Skill from './Skill';
import Contact from './Contact'
import './App.css';
import HomeNav from './homeNav';
import Experience from './Experince';
import Projects from './Projects';
import Testimonials from './testimonials ';
import Footer from './Footer';
function App() {
  return (
    <div className="App">
      <HomeNav/>
      <Experience/>
      <Education/>
      <Service/>
      <Skill/>
      <Projects/>
      <Testimonials />
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
