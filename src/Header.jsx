import './Header.css';
import { Link } from 'react-router-dom';

export default function Header(){
    return(
        <>
        <div id='links'>
            <Link to='/'>
    <img  id='logo' src="logo.png" alt="" /></Link>
    <h3 >Beyond Miles</h3>
    <div className='navLinks'>
      {/* <a href="#aboutUs">About us </a> */}
      <a href='#FAQ'>FAQ</a>
      <a href="#review">Review </a>
      <Link to='/Sign'>Sign in</Link>
      <Link to='/profile'>
      <img id='profile' src="./LoginImg.jpeg" alt="" />
      </Link>
     </div>
     </div>
        
        </>
    )
}