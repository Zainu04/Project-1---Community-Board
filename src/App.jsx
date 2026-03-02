import Card from './components/card'
import './App.css'

function App() {
  const resources = [
    { title: "Figma", description: "Collaborative interface design tool.", link: "https://figma.com" },
    { title: "Adobe XD", description: "UI/UX design and prototyping tool.", link: "https://adobe.com/products/xd.html" },
    { title: "Nielsen Norman Group", description: "UX research and usability resources.", link: "https://nngroup.com" },
    { title: "Interaction Design Foundation", description: "UX courses and certifications.", link: "https://interaction-design.org" },
    { title: "Google UX Certificate", description: "Beginner-friendly UX certificate on Coursera.", link: "https://coursera.org" },
    { title: "Dribbble", description: "Portfolio platform for designers.", link: "https://dribbble.com" },
    { title: "Behance", description: "Creative portfolio showcase platform.", link: "https://behance.net" },
    { title: "CodePen", description: "Online editor for front-end experiments.", link: "https://codepen.io" },
    { title: "UX Collective", description: "Medium publication with UX case studies.", link: "https://uxdesign.cc" },
    { title: "Awwwards", description: "Website showcasing award-winning designs.", link: "https://awwwards.com" }
  ]

  return (
    <div className="App">
      <h1>UX Design Learning Hub</h1>
      <p className="subtitle"> Curated Resources for aspiring UX designers</p>
      <div className="card-container">
        {resources.map((res, index) => (
          <Card 
            key={index} 
            title={res.title} 
            description={res.description} 
            link={res.link} 
          />
        ))}
      </div>
    </div>
  )
}

export default App
  
