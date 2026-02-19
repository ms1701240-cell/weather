const rows = document.getElementById("rowsbody");
const btn = document.getElementById("btnsearch");
const input = document.getElementById("search");
const alertcity = document.getElementById("alert");
const load = document.getElementById("loader");

let arrayweather, currentweather, cityname, weather;

async function weatherdisplay(city = "cairo") {
    try {
        let data = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=b5b7cf57a26f42eb950201628251409&q=${city}&days=3&aqi=yes&alerts=yes`);
        weather = await data.json();
        arrayweather = weather.forecast.forecastday;
        currentweather = weather.current;
        
        display();
        
        // إخفاء اللودر
        load.classList.add("d-none");
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        alertcity.classList.add("d-none");
    } catch {
        input.classList.add("is-invalid");
        alertcity.classList.remove("d-none");
        load.classList.add("d-none");
    }
}

// تشغيل عند البداية
weatherdisplay();

function display() {
    let box = "";
    let daynamenow = new Date(arrayweather[0].date);
    let dnow = daynamenow.toLocaleDateString("en-US", { weekday: "long" });
    cityname = weather.location.name;

    // اليوم الحالي (يأخذ مساحة كاملة في الموبايل و ثلث المساحة في الكبير)
    box += `
    <div class="col-12 col-lg-4">
        <div class="card h-100 bg-primary text-white shadow-lg">
            <div class="card-header bg-dark bg-opacity-25 d-flex justify-content-between p-3">
                <span class="fw-bold">${dnow}</span>
                <span>${arrayweather[0].date}</span>
            </div>
            <div class="card-body text-center p-4">
                <h3 class="display-6">${cityname}</h3>
                <h1 class="display-1 fw-bold">${currentweather.temp_c}°C</h1>
                <img src="https:${currentweather.condition.icon}" width="90" alt="weather-icon">
                <p class="fs-4 text-warning">${currentweather.condition.text}</p>
                <div class="d-flex justify-content-around mt-4 border-top pt-3">
                    <span><i class="fa-solid fa-umbrella"></i> ${arrayweather[0].day.daily_chance_of_rain}%</span>
                    <span><i class="fa-solid fa-wind"></i> ${currentweather.wind_kph}km/h</span>
                </div>
            </div>
        </div>
    </div>`;

    // توقعات الأيام القادمة
    arrayweather.forEach(function (day, index) {
        if (index == 0) return;

        let days = new Date(day.date);
        let displaydays = days.toLocaleDateString("en-US", { weekday: "long" });

        box += `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 bg-dark bg-opacity-75 text-white text-center shadow">
                <div class="card-header bg-white bg-opacity-10 p-3">
                    <span class="fw-bold">${displaydays}</span>
                </div>
                <div class="card-body p-4">
                    <img src="https:${day.day.condition.icon}" width="64" alt="weather-icon">
                    <h2 class="mt-2">${day.day.maxtemp_c}°C</h2>
                    <h5 class="text-secondary">${day.day.mintemp_c}°C</h5>
                    <p class="text-info mt-3">${day.day.condition.text}</p>
                </div>
            </div>
        </div>`;
    });
    rows.innerHTML = box;
}

// البحث عند الضغط على الزر
btn.addEventListener("click", function () {
    let city = input.value.trim();
    if (city != "") {
        load.classList.remove("d-none"); // إظهار اللودر أثناء البحث
        weatherdisplay(city);
    }
});

// البحث عند الضغط على Enter
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        btn.click();
    }
});
