import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'
import './App.css'
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage'; 
import Navbar from "./Navbar";
import Logo from './Logo';
import SearchBar from './searchbar';
import ProductPage  from './ProductPage';
import Login from './Login'
function App() {

  return (
    <>
     <Router>

<div className="Enire_page">


    <div style={{backgroundColor:"black",height:"7vh",display:"flex",justifyContent:"space-between"}} className="Navbar">

         <Logo/>

         <SearchBar/>
        
         <div style={{padding:"5px"}} className="navigation_bars">{/* this is one thing _right side*/}

          <Navbar/>

         </div>{/* navigation_bars*/}
      
 </div>{/*Navbar*/}

       <div>
         <Routes>
          <Route path="/Home" element={<HomePage/>}/>
          <Route path="/About" element={<AboutPage/>}/>
          <Route path="/Contact" element={<ContactPage/>}/>
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="Login" element={<Login/>}/>
         </Routes>
       </div>

   
</div>{/* Enire_page*/}
  </Router>
    </>
  )
}

export default App
