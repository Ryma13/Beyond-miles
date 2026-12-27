import './Accueil.css';
import { Link } from 'react-router-dom';

export default function Header(){
    return(
        <>
        <div id='links'>
            <Link to='/'>
    <img  id='logo' src="logo.png" alt="" /></Link>
    <h3 >Beyond Miles</h3>
    <div className='navLinks'>
      <a href="">About us </a>
      <a href="">FAQ</a>
      <a href="">Review </a>
      <Link to='/Sign'>Sign in</Link>
      <Link to='/profile'>
      <img id='profile' src="./LoginImg.jpeg" alt="" />
      </Link>
     </div>
     </div>

        </>
    )
}