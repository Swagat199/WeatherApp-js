let URL="https://api.openweathermap.org/data/2.5/weather?&appid=18146d7145c4a63532cb4060429532e0&units=metric"
let inpcity=document.querySelector("input")
let temp=document.querySelector(".temp")
let city=document.querySelector(".city")
let humival=document.querySelector(".humi-val")
let windval=document.querySelector(".wind-val")
let m_img=document.querySelector(".m-img")

let func = async()=>{
let nwURL=`${URL}&q=${inpcity.value}`
let w = await  fetch(nwURL)
console.log(w.status);
if(w.status==404)
{
    document.querySelector(".err").style.display="block";
}
let data= await w.json()
console.log(data);

temp.innerText=Math.round(data.main.temp)+"°C"
city.innerText=inpcity.value
humival.innerText=data.main.humidity+"%"
windval.innerText=data.wind.speed+"km/h"
check_weather_condition(data.weather[0].main)
}
function check_weather_condition(weather)
{
   m_img.src=`images/${weather}.png`
   console.log(weather);
}
