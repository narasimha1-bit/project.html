const base_url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/bangalore?unitGroup=metric&key=EJ6UBL2JEQGYB3AA4ENASN62J&contentType=json`

let  wetherData; 

const btnGo = document.getElementById('btnGo');
const weakDayReport = document.getElementById('weakDayReport');
const dayReport = document.getElementById('dayReport');
const currentTemp = document.getElementById('currentTemp')
const currentDate = document.getElementById('currentDate')
const currentDesc = document.getElementById('currentDesc')
const currentPerc = document.getElementById('currentPerc')
const currentlocation = document.getElementById('currentlocation');
const uvIndex = document.getElementById('uvIndex');
const windStatus = document.getElementById('windStatus');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');
const humidity = document.getElementById('humidity');
const visibility = document.getElementById('visibility');
const dew = document.getElementById('dew');

const completeWeekTabBtn = document.getElementById('completeWeekTab');
const oneDayTabBtn = document.getElementById('oneDayTab');


btnGo.addEventListener('click', () =>{
    const searchValue = document.getElementById('inputSearch')
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchValue.value}?unitGroup=metric&key=EJ6UBL2JEQGYB3AA4ENASN62J&contentType=json`
    loadWeatherReportForSelectedCity(url)
});

completeWeekTabBtn.addEventListener('click', () =>{
    weekDayReport();
});

oneDayTabBtn.addEventListener('click', () =>{
   oneDayReport();
});

const loadWeatherReport = async () => {
    try {
        wetherData = {}
        let wetherResponse = await fetch(base_url);
        const data = await wetherResponse.json();
        wetherData = data;
        updateDataOnUI()
    } catch (e) {

    }
}

 loadWeatherReport();

const loadWeatherReportForSelectedCity = async (base_url) => {
    try {
        wetherData = {}
        let wetherResponse = await fetch(base_url);
        let data = await wetherResponse.json()
        wetherData = data;
        updateDataOnUI()
    } catch (e) {

    }
}

const updateDataOnUI = () => {
    const data = wetherData;
    const currentDayaData = data.days[0];
    const dateStr = currentDayaData.datetime;
    const weekName = new Date(dateStr).toLocaleDateString("en-US", { weekday: "long" })
    currentTemp.textContent = `${currentDayaData.temp} °C`;
    currentDate.textContent = weekName + ', '+ currentDayaData.sunrise;
    currentDesc.textContent = currentDayaData.description;
    currentPerc.textContent = `${currentDayaData.conditions } -  ${currentDayaData.precipprob } %`;
    currentlocation.textContent = `${ data.timezone }, ${ data.address }`;
    let daysArray = data.days;
     let next7days = [];
    daysArray.forEach((item,i)=>{
        if(i < 7){
            next7days.push(item);
        }
    });
    let weekDayReportHTML = ''
    next7days.forEach(element => {
        const date = new Date(element.datetime);
        const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
        weekDayReportHTML = weekDayReportHTML + `<div class="col forecast-card ">
                                          <img src="images/sun.png" alt="" height="40" width="40">
                                <p>${dayName}</p>
                                <span>${element.temp}°C</span>
                            </div>`
    });
    weakDayReport.innerHTML = weekDayReportHTML;
    let currentConditions = data.currentConditions;
    windStatus.textContent = currentConditions.windspeed;
    uvIndex.textContent = currentDayaData.uvindex;
    sunrise.textContent = `${currentDayaData.sunrise} AM`;
    sunset.textContent = `${currentDayaData.sunset} PM`;
    humidity.textContent = `${currentDayaData.humidity} %`;
    visibility.textContent = currentDayaData.visibility;
    dew.textContent = currentDayaData.dew;
}



const weekDayReport = ()=>{
    let weekData = { ...wetherData }
    weakDayReport.innerHTML = '';
    dayReport.innerHTML = '';
    let next7days = [];
     weekData.days.forEach((item,i)=>{
        if(i < 7){
            next7days.push(item);
        }
    });
    let weekDayReportHTML = ''
    next7days.forEach(element => {
        const date = new Date(element.datetime);
        const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
        weekDayReportHTML = weekDayReportHTML + `<div class="col forecast-card ">
                                          <img src="images/sun.png" alt="" height="40" width="40">
                                <p>${dayName}</p>
                                <span>${element.temp}°C</span>
                            </div>`
    });
    weakDayReport.innerHTML = weekDayReportHTML;
}

const oneDayReport = () => {
    let dayData = { ...wetherData }
    weakDayReport.innerHTML = ''
    dayReport.innerHTML = '';
    let hours = dayData.days[0].hours;
    let dayReportHTML = ''
    hours.forEach(element => {
        const timestamp = element.datetimeEpoch;
        const date = new Date(timestamp * 1000);
        const time = date.toLocaleString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }) + (date.getHours() < 12 ? " AM" : " PM");

        dayReportHTML = dayReportHTML + `<div class="col-md-2 col-sm-2 forecast-card ">
                                        <h6 >${time}</h6>
                                          <img src="images/rain.png" alt="" height="60" width="60">
                                        <p>${element.temp}°C</p>
                            </div>`
    });
    weakDayReport.style.innerHTML = ''
    dayReport.innerHTML = dayReportHTML;
}