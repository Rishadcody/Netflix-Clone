 import React, { useEffect, useState } from 'react'
import './Player.css'
 import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'
function Player() {
  const {id} = useParams()
  const navigate = useNavigate();
const [apiData,setApiData] = useState({
  name : "",
  key:"",
  published_at: "",
  typeof: ""
})
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYzY0MTI5MTJjMDY5MTVkYTI4MTFhYWU0MDk3YWI0YyIsIm5iZiI6MTc5NjY0MjA3My40MTY5OTk4LCJzdWIiOiI2YjE2OTUxOWIzY2EzNGVlMmQ0ZDg4ZGUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.7eI18betDqulf2CHM0Rj9npJBuYbveQqzG6oCojk2jQ'
  }
};               
useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => {
      console.log("Status:", res.status);
      return res.json();
    })
    .then(data => {
      console.log("Full API response:", data);

      if (data.results?.length > 0) {
        setApiData(data.results[0]);
      } else {
        console.log("No trailer available for this movie");
      }
    })
    .catch(error => console.log(error));
}, []);
  return (
    <div className='player'>
      <img src={back_arrow_icon} alt='Back' onClick={()=>{navigate(-1)}} />

      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="trailer"
      ></iframe>
      <div className='player-info'>
        <h2>Trailer</h2>
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player