
import StickyHeader from './common/StickyHeader';
import ContactUs from './components/contactUs';
import Gallery from './components/gallery';
import Landing from './components/landing';
import PersonalFavorites from './components/personalFavorites';
import Profile from './components/profile';
function App() {


  return (
    
    <>
     <StickyHeader/>
     <div className="app">
       
      <Landing/> 
       <PersonalFavorites/>
       <Gallery/>
      
      
      <Profile/>
      <ContactUs/> {/* */} 
    </div>  
    </>
  )
}

export default App
