import Courses from './course/Courses';
import css from './assets/CSS.jpg';
import js from './assets/JS.png';
import html from './assets/HTML.png';




function App() {
  return (
    <>
      <Courses name ="HTML" price= "$199" image= {html} />
      <Courses name = "CSS " price = "$250" image ={js} />
      <Courses name = "JavaScript" price = "$500" image ={css} />
    </>
  )
}

export default App
