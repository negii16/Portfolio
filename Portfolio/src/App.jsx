import "./App.css";
import Header from "./header/Header";
import Profile from "./profile/Profile";
import About from "./about/About";
import SkillSection from "./skills/SkillSection";
import Projects from "./projects/Projects";
import Contacts from "./contact/Contacts";
function App() {
  return (
    <div>
      <Header />
      <Profile />
      <About />
      <SkillSection />
      <Projects />
      <Contacts />
    </div>
  );
}

export default App;
