import './TripsCard.css'
import { Link } from 'react-router-dom'
export default function TripsCard({trips}){
    return(
        <>
        <h2>What kind of experience are you looking for?</h2>
        <div className="TripCon">
        {trips.map(trip=>{
            return(
            <div className="TripCard" key={trip.id}>
            <Link to={`/Trip/${trip.id}`}>
            <img src={trip.img} alt="Indispo" />
            <p>{trip.name} </p>
            </Link>
            </div>
           ) 
        })}
        </div>
        </>
    )
}