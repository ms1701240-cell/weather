const rows=document.getElementById("rowsbody");
const btn=document.getElementById("btnsearch");
const input=document.getElementById("search");
const alertcity=document.getElementById("alert");
const load=document.getElementById("loader")
let arrayweather;
let currentweather;
let cityname;
let weather
async function weatherdisplay(city="cairo") {
    try{
         let data= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=b5b7cf57a26f42eb950201628251409&q=${city}&days=3&aqi=yes&alerts=yes`);
        
     weather= await data.json();
    arrayweather=weather.forecast.forecastday;
   
    currentweather=weather.current;
    console.log(arrayweather);
    display();
    setTimeout(loadweather,700)
     input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    alertcity.classList.add("d-none");
    }
   catch{
    input.classList.add("is-invalid");
    alertcity.classList.remove("d-none");
   }
}
weatherdisplay();
function loadweather(){
    load.classList.add("d-none")
}
function display(){
    let box="";
    let daynamenow = new Date(arrayweather[0].date);
    let dnow =daynamenow.toLocaleDateString("en-US",{weekday:"long"});
     cityname =weather.location.name;
    box+=` <div class="col-md-4 dflex ">
            <div class="card h-100 bg-primary">
            <img src="https:${currentweather.condition.icon}" class="card-img-top w-25 pos2 " alt="...">
  <div class="card-body text-center text-white">
  <h4 >${dnow}</h4>
    <p class="card-text fs-1 text-start text-warning">${cityname}</p>
     <h2 class="card-text fs-1">${currentweather.temp_c}°C</h2>
      <p class="card-text fs-4">${currentweather.condition.text}</p>
     <p class="card-text mx-5"><i class="fa-solid fa-umbrella"></i> ${arrayweather[0].day.daily_chance_of_rain}<i class="fa-solid fa-percent"></i>  <i class="fa-solid fa-wind"></i>  ${currentweather.wind_kph}km/h <i class="fa-solid fa-compass"></i> ${currentweather.wind_dir}   </p>
  </div>
</div>
           </div>

    `;

     

       
    arrayweather.forEach(function(day,index){
        if(index==0)return;

       let days=new Date(day.date);
       displaydays=days.toLocaleDateString("en-US",{weekday:"long"});

        box+=`<div class="col-4 dflex">
            <div class="card h-100 bg-primary ">
  <img src="https:${day.day.condition.icon}" class="card-img-top w-25 pos2 " alt="...">
  <div class="card-body text-center text-white">
     <h4>${displaydays}</h4>
     <p class="card-text my-4 fs-2">${day.day.maxtemp_c}°C</p>
      <p class="card-text">${day.day.mintemp_c}°C </p>
      <p class="card-text my-5 fs-4">${day.day.condition.text} </p>
  </div>
</div>
           </div>
        `
    });
    rows.innerHTML=box;
}

btn.addEventListener("click",function(){
   let city=input.value.toLowerCase();
   if(city!=""){
    weatherdisplay(city);
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    alertcity.classList.add("d-none");
   }else{
    input.classList.add("is-invalid");
    alertcity.classList.remove("d-none");
   }
});

     



