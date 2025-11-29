import { useEffect, useState } from 'react'
import './clock.css';

function Clock() {

  const [currentTime,setCurrentTime] = useState(new Date());

  useEffect(()=>{
    const timer = setInterval(()=>{
        setCurrentTime(new Date());
    },1000);

    return () => clearInterval(timer);
  },[])

  const leadZero = (n) => {
    return n < 10 ? `0${n}` : n; 
  }

  const formatHour = (h) => {
      return h === 0 ? 12 : h >12 ? h - 12 : h;
  };

  const formatDate = (d) => {
    const option = {weekday : "long" , year : "numeric" , month : "long" , day : "numeric"}
    return d.toLocaleDateString(undefined,option);
  }

    return (
        <>
         <div className="cls">
            <h1>Digital Clock</h1>
            <div className="time">
              {leadZero(formatHour(currentTime.getHours()))}:
              {leadZero(formatHour(currentTime.getMinutes()))}:
              {leadZero(formatHour(currentTime.getSeconds()))} 
              {currentTime.getHours() >= 12 ? " PM" : " AM"}
            </div>
            <div className="date">
              {formatDate(currentTime)}
            </div>
         </div>
        </>
      )
    }
    
    export default Clock