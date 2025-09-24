import './App.css'
import Header from './components/Header.tsx'
import Body from './components/Body.tsx'
import Footer from './components/Footer.tsx'; 

function App() {

  return (
    <>
      <div className="container">
        <div className="Header"><Header/></div>
        <div className = "Body"><Body/></div>
        <div className = "Footer"><Footer/></div>
      </div> 
    </>
  )
}

export default App
