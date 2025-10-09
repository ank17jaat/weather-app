document.getElementById("getWeather").addEventListener("click", function () {
    let city = document.getElementById("city").value;
    let apiKey = "69332d1403242058f44dfeb972a2229b";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then((response) => {
            if (!response.ok) throw new Error("City not found");
            return response.json();
        })
        .then((data) => {
            console.log(data);  // log for debugging
            document.getElementById("result").innerHTML = `
                <h1>${data.name}</h1>
                <p>Temperature: ${data.main.temp} ℃</p>
                <p>Condition: ${data.weather[0].description}</p>
            `;
            document.getElementById("result").style.margin = "auto";  // set text color to white
        })
        .catch((error) => {
            document.getElementById("result").innerHTML = `
                <p style="color:red">${error.message}</p>
            `;
        });
});

document.getElementById("city").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        document.getElementById("getWeather").click();
    }
});
