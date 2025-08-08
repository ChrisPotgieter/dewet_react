
import { useState, useEffect } from 'react';
import StickyHeader from './common/StickyHeader';
import ContactUs from './components/contactUs';
import Gallery from './components/gallery';
import Landing from './components/landing';
import PersonalFavorites from './components/personalFavorites';
import Profile from './components/profile';
import PersonalFavourites from './components/personalFavourites';
import VimeoHeroGallery from './components/personalFavourites';
function App() {
  const [showHeader, setShowHeader] = useState(false);   // false while Landing is in view

  useEffect(() => {
    // Make sure your Landing root element has id="landing"
    const landing = document.getElementById("landing");
    if (!landing) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // When Landing is NOT intersecting, show the header
        setShowHeader(!entry.isIntersecting);
      },
      {
        // Tune this threshold to taste; 0.6 = 60% of Landing still visible
        threshold: 0.5,
      }
    );

    observer.observe(landing);
    return () => observer.disconnect();
  }, []);

  return (
    
    <>
        {showHeader && <StickyHeader />}
     <div className="app">
    
    <Landing id="landing" /> 
     <VimeoHeroGallery/>
  {/*    <PersonalFavorites/>*/}  
       <Profile/>
       <Gallery/>
      
      <ContactUs/>  
    </div>  
    </>
  )
}

export default App
