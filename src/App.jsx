import {Routes,Route} from 'react-router-dom'
import Accueil from './Accueil';
import SignIn from './SignIn';
import Header from "./Header";
import Profile from './Profile';
import { useState } from 'react';
export default function App(){
  const [user,SetUser]=useState({
    name:'',
    email:'',
    mdp:'',
  })
  return(<>
  <Header/>
   <Routes>
    <Route path='/' element={<Accueil/>}></Route>
    <Route path='/Sign' element={<SignIn SetUser={SetUser}/>} ></Route>
    <Route path='/profile' element={<Profile user={user}/>} ></Route>
    </Routes>
    </>
  )
}