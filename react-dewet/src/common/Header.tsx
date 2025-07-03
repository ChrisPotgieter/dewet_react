
import "../styles/header.css";

export default function Header() {


  return (
   <div>
     <img className='corner-logo' src="./logo.svg" alt="logo" />
 <h1 className='corner-title1' >UYS</h1>
 <h1 className='corner-title2' >FILMS</h1>
 <header className="header-nav">
  <nav>
    <ul className="nav-links">
      <li><a href="#">Home</a></li>
      <li><a href="#">Past Work</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  </nav>
</header>
   </div>
  );
}
