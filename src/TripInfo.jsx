import { useParams } from "react-router-dom"
import './TripInfo.css';
export default function TripInfo({trips}){
    const {id}=useParams()
    // const trip={
    // id: 1, 
    // name: "Adventure Trips",
    //  img: "AT.jpeg",
    // info: [
    //   {
    //     catg: "North Coast Tour",
    //     about: "Swimming and hiking in the north.",
    //     duration: "3 days", price: "1800 MAD",
    //     includes: "Transport, hotel, breakfast, guide",
    //     places: [
    //       { name: "Belyounech Beach", info: "Clear turquoise water under Jbel Musa.", img: "BB.jpeg" },
    //       { name: "Akchour", info: "Waterfalls and hiking near Chefchaouen.", img: "akchour.jpeg" },
    //     ],
    //   }]
    const trip=trips.find((trip)=>trip.id==Number(id))
    return (
        <div className="cards">
        {trip.info.map((infor)=>(
            <section className='CardInfo' key={infor.catg}>    
                <img src={infor.img} alt='indo'/>
                <h4>{infor.catg}</h4>
                <p>Duration:{infor.catg}</p>
                <p>Price for one person:{infor.price}</p>
                <button>Book this Trip</button> 
            </section>
        ))}
          </div>
    )
}