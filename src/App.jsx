import { Routes, Route } from "react-router-dom";
import Accueil from "./Accueil";
import SignIn from "./SignIn";
import Header from "./Header";
import Profile from "./Profile";
import { useState } from "react";
import TripsCard from "./TripsCard";
import TripInfo from "./TripInfo";
import FAQ from './FAQ';
import AboutUs from "./aboutUs";
import Review from './review.jsx'
export default function App() {
  const [user, SetUser] = useState({
    name: "",
    email: "",
    mdp: "",
  });
  const trips = [
    {
      id: 1,
      name: "Adventure Trips",
      img: "/AT.jpeg",
      info: [
        {
          catg: "North Coast Tour",
          about: "Swimming and hiking in the north.",
          duration: "3 days",
          price: "1800 MAD",
          img: "/TM.jpeg",
          includes: "Transport, hotel, breakfast, guide",
          places: [
            {
              name: "Belyounech Beach",
              info: "Clear turquoise water under Jbel Musa.",
              img: "BB.jpeg",
            },
            {
              name: "Akchour",
              info: "Waterfalls and hiking near Chefchaouen.",
              img: "akchour.jpeg",
            },
          ],
        },
        {
          catg: "Atlas Hiking Tour",
          about: "Climb the highest mountain in North Africa.",
          duration: "3 days",
          price: "2500 MAD",
          img: "/TM.jpeg",
          includes: "Transport, mountain refuge, meals, guide",
          places: [
            {
              name: "Imlil",
              info: "Mountain village where the hike starts.",
              img: "imlil.jpeg",
            },
            {
              name: "Mount Toubkal",
              info: "The highest peak in North Africa.",
              img: "Toubkal.jpeg",
            },
          ],
        },
        {
          catg: "Atlas Hiking Tour",
          about: "Climb the highest mountain in North Africa.",
          duration: "3 days",
          price: "2500 MAD",
          img: "/TM.jpeg",
          includes: "Transport, mountain refuge, meals, guide",
          places: [
            {
              name: "Imlil",
              info: "Mountain village where the hike starts.",
              img: "imlil.jpeg",
            },
            {
              name: "Mount Toubkal",
              info: "The highest peak in North Africa.",
              img: "Toubkal.jpeg",
            },
          ],
        },
        {
          catg: "Atlas Hiking Tour",
          about: "Climb the highest mountain in North Africa.",
          duration: "3 days",
          price: "2500 MAD",
          img: "/TM.jpeg",
          includes: "Transport, mountain refuge, meals, guide",
          places: [
            {
              name: "Imlil",
              info: "Mountain village where the hike starts.",
              img: "imlil.jpeg",
            },
            {
              name: "Mount Toubkal",
              info: "The highest peak in North Africa.",
              img: "Toubkal.jpeg",
            },
          ],
        },
        {
          catg: "Atlas Hiking Tour",
          about: "Climb the highest mountain in North Africa.",
          duration: "3 days",
          price: "2500 MAD",
          img: "/TM.jpeg",
          includes: "Transport, mountain refuge, meals, guide",
          places: [
            {
              name: "Imlil",
              info: "Mountain village where the hike starts.",
              img: "imlil.jpeg",
            },
            {
              name: "Mount Toubkal",
              info: "The highest peak in North Africa.",
              img: "Toubkal.jpeg",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      name: "Cultural Trips",
      img: "CT.jpeg",
      info: [
        {
          catg: "Imperial Cities Tour",
          about: "Old medinas, gates and traditional crafts.",
          duration: "3 days",
          price: "2200 MAD",
          includes: "Transport, riad, breakfast, guide",
          places: [
            {
              name: "Fes",
              info: "Old medina, tanneries and Al Quaraouiyine.",
              img: "fes.jpeg",
            },
            {
              name: "Meknes",
              info: "Famous for the Bab Mansour gate.",
              img: "meknes.jpeg",
            },
          ],
        },
        {
          catg: "History Tour",
          about: "Discover Roman ruins and a holy town.",
          duration: "1 day",
          price: "600 MAD",
          includes: "Transport, lunch, guide",
          places: [
            {
              name: "Volubilis",
              info: "Ancient Roman ruins with mosaics.",
              img: "volubilis.jpeg",
            },
            {
              name: "Moulay Idriss",
              info: "A hilltop town next to Volubilis.",
              img: "idriss.jpeg",
            },
          ],
        },
      ],
    },
    {
      id: 3,
      name: "Exploring the City",
      img: "MT.jpeg",
      info: [
        {
          catg: "West Coast Cities",
          about: "Ocean air and historic port cities.",
          duration: "3 days",
          price: "1900 MAD",
          includes: "Transport, hotel, breakfast",
          places: [
            {
              name: "El Jadida",
              info: "Portuguese city and its old cistern.",
              img: "jadida.jpeg",
            },
            {
              name: "Essaouira",
              info: "Windy port city with a relaxed medina.",
              img: "essaouira.jpeg",
            },
          ],
        },
        {
          catg: "Big Cities Tour",
          about: "Modern Morocco and famous monuments.",
          duration: "2 days",
          price: "1300 MAD",
          includes: "Train tickets, hotel, breakfast",
          places: [
            {
              name: "Casablanca",
              info: "Hassan II Mosque and the Corniche.",
              img: "casa.jpeg",
            },
            {
              name: "Rabat",
              info: "Hassan Tower and the Kasbah of the Udayas.",
              img: "rabat.jpeg",
            },
          ],
        },
      ],
    },
    {
      id: 4,
      name: "A mix of evrything ",
      img: "rabat.jpeg",
      info: [
        {
          catg: "Merzouga Tour",
          about: "Camel rides and a night under the stars.",
          duration: "3 days",
          price: "2400 MAD",
          includes: "Transport, desert camp, hotel, meals, camel ride",
          places: [
            {
              name: "Todra Gorge",
              info: "Huge rock walls on the way to the desert.",
              img: "todra.jpeg",
            },
            {
              name: "Erg Chebbi",
              info: "Golden dunes and desert camps.",
              img: "merzouga.jpeg",
            },
          ],
        },
        {
          catg: "Zagora Tour",
          about: "A shorter desert trip through palm valleys.",
          duration: "2 days",
          price: "1100 MAD",
          includes: "Transport, camp, dinner, breakfast",
          places: [
            {
              name: "Ait Benhaddou",
              info: "A historic village built of earth.",
              img: "ait.jpeg",
            },
            {
              name: "Zagora",
              info: "Palm groves and the gateway to the desert.",
              img: "zagora.jpeg",
            },
          ],
        },
      ],
    },
  ];
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={
          <>
              <Accueil />
              <div id="explore">
                <TripsCard trips={trips} />
              </div>
              <div id="FAQ">
                <FAQ />
              </div>
              
               <div id="review">
                <Review />
              </div>
              <div id="aboutUs">
                <AboutUs />
              </div>
            </>
          }
        ></Route>
        <Route
          path="/Sign"
          element={<SignIn user={user} SetUser={SetUser} />}
        ></Route>
        <Route path="/profile" element={<Profile user={user} />}></Route>
        <Route path="/Trip/:id" element={<TripInfo trips={trips} />} />
      </Routes>
    </>
  );
}
