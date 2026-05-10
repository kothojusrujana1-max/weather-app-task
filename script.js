async function getData(e) {
    e.preventDefault();

    let cityInput = document.getElementById("text-box");
    let city = cityInput.value.trim();

    //  validation
    if (city === "") {
        alert("Please enter city name");
        return;
    }

    let pattern = /^[A-Za-z\s]+$/;

    if (!pattern.test(city)) {
        alert("Invalid city name");
        return;
    }

    let loader = document.getElementById("load");
    loader.style.display = "block";

    let api =
        `https://api.weatherapi.com/v1/forecast.json?key=fe34a73653804481aeb95556260205&q=${city}&days=7`;

    try {

        let response = await fetch(api);
        let data = await response.json();

        // Invalid city
        if (data.error) {
            alert(data.error.message);
            return;
        }

        showWeather(data);

    } catch (error) {

        alert("Something went wrong");

    } finally {

        loader.style.display = "none";
        cityInput.value = "";

    }
}


//  form
function showForm() {

    document.getElementById("empty-box").style.display = "none";

    document.getElementById("form-box").style.display = "block";
}



// Display weather data
function showWeather(data) {

    let hourlyData = "";
    let hours = data.forecast.forecastday[0].hour;

    // Every 3 hours data
    for (let i = 0; i < hours.length; i += 3) {

        hourlyData += `
        
            <div class="col text-center border-end">
            
                <p class="small">
                    ${hours[i].time.split(" ")[1]}
                </p>

                <img src="https:${hours[i].condition.icon}" width="50">

                <h6 class="mt-2">
                    ${hours[i].temp_c}°C
                </h6>

            </div>
        
        `;
    }



    // Weekly Forecast
    let weekData = "";

    data.forecast.forecastday.forEach((item, index) => {

        let date = new Date(item.date);

        let dayName =
            index === 0
                ? "Today"
                : date.toLocaleDateString("en-US", {
                    weekday: "long"
                });

        weekData += `

            <div class="d-flex justify-content-between align-items-center border-bottom py-3">

                <h6>${dayName}</h6>

                <img src="https:${item.day.condition.icon}" width="40">

                <p class="m-0">
                    ${item.day.condition.text}
                </p>

                <h6>
                    ${item.day.maxtemp_c}° /
                    ${item.day.mintemp_c}°
                </h6>

            </div>

        `;
    });




    // Main UI
    let result = `

        <div class="row g-4">

            <!-- Left Side -->
            <div class="col-lg-8">

                <!-- Current Weather -->
                <div class="card bg-secondary bg-opacity-25 text-white border-0 rounded-4 p-4">

                    <div class="row align-items-center">

                        <div class="col-md-8">

                            <h2>${data.location.name}</h2>

                            <p class="text-info">
                                ${data.current.condition.text}
                            </p>

                            <h1 class="display-2 fw-bold">
                                ${data.current.temp_c}°C
                            </h1>

                            <p>
                                Feels like ${data.current.feelslike_c}°C
                            </p>

                        </div>

                        <div class="col-md-4 text-center">

                            <img 
                                src="https:${data.current.condition.icon}" 
                                width="140"
                            >

                        </div>

                    </div>

                </div>



                <!-- Today's Forecast -->
                <div class="card bg-secondary bg-opacity-25 text-white border-0 rounded-4 p-4 mt-3">

                    <h5 class="mb-4">
                        Today's Forecast
                    </h5>

                    <div class="row">
                        ${hourlyData}
                    </div>

                </div>



                <!-- Air Conditions -->
                <div class="card bg-secondary bg-opacity-25 text-white border-0 rounded-4 p-4 mt-3">

                    <div class="row g-4">

                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-wind"></i>
                                Wind Speed
                            </p>

                            <h4>
                                ${data.current.wind_kph} km/h
                            </h4>

                        </div>



                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-droplet"></i>
                                Humidity
                            </p>

                            <h4>
                                ${data.current.humidity}%
                            </h4>

                        </div>



                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-temperature-three-quarters"></i>
                                Real Feel
                            </p>

                            <h4>
                                ${data.current.feelslike_c}°C
                            </h4>

                        </div>



                        <div class="col-md-6">

                            <p>
                                <i class="fa-solid fa-sun"></i>
                                UV Index
                            </p>

                            <h4>
                                ${data.current.uv}
                            </h4>

                        </div>

                    </div>

                </div>

            </div>




            <!-- Right Side -->
            <div class="col-lg-4">

                <div class="card bg-secondary bg-opacity-25 text-white border-0 rounded-4 p-4 h-100">

                    <h5 class="mb-4">
                        7-Day Forecast
                    </h5>

                    ${weekData}

                </div>

            </div>

        </div>

    `;

    document.getElementById("ref").innerHTML = result;
}