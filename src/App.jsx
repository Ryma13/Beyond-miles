import { Routes, Route } from "react-router-dom";
import Accueil from "./Accueil";
import SignIn from "./SignIn";
import Header from "./Header";
import Profile from "./Profile";
import { useState } from "react";
import TripsCard from "./TripsCard";
export default function App() {
  const [user, SetUser] = useState({
    name: "",
    email: "",
    mdp: "",
  });
  const trips = [
     {
    name: "Adventure Trips",
    img: "AT.jpeg"
  },
  {
    name: "Cultural Trips",
    img: "CT.jpeg"
  },
  {
    name: "Exploring the City",
    img: "MT.jpeg"
  },
  {
    name: "Surprise Me!",
    img: "MT.jpeg"
  }
  ];
  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Accueil />
              <div id="explore">
                <TripsCard  trips={trips}/>
              </div>
            </>
          }
        ></Route>
        <Route
          path="/Sign"
          element={<SignIn user={user} SetUser={SetUser} />}
        ></Route>
        <Route path="/profile" element={<Profile user={user} />}></Route>
      </Routes>
    </>
  );
}
