// WRITE YOUR JS CODE HERE

//definations
let buttons =document.querySelectorAll("#sections");
let sections =document.querySelectorAll(".app-section");
let sidebar = document.getElementById("sidebar");
let togg =document.querySelector("#sidebar-toggle");
let img =document.querySelector("#apod-image");
let video =document.querySelector("#apod-video");
let btnImg =document.querySelector("#btnView");
let boxDate =document.querySelector("#apod-date-input");
let viDate =document.querySelectorAll(".apod-date-span");
let explan =document.querySelector("#apod-explanation");
let titleHead =document.querySelector("#apod-title");
let btnLoad =document.querySelector("#load-date-btn");
let loading =document.querySelector("#apod-loading");
let hidd =document.querySelector("#hidd");
let hiddOn =document.querySelector("#hidd-1");
let todayBtn =document.querySelector("#today-apod-btn");
// let apiKey ="iR3KHp7HFC7XNh8osPY7tDMDJ5ghBuzleZBzLO2m";
let planetcards =document.querySelectorAll(".planet-card");


//sidebar
document.addEventListener("DOMContentLoaded", () => {
  togg.addEventListener("click", function(e) {
    e.stopPropagation(); 
    sidebar.classList.toggle("sidebar-open");
  });
  document.addEventListener("click", function(e) {
    if (sidebar.classList.contains("sidebar-open") && !sidebar.contains(e.target)) {
      sidebar.classList.remove("sidebar-open");
    }
  });
  buttons.forEach(function(btn){
    btn.addEventListener("click",function(){
      sections.forEach(function(sec){
        sec.classList.add("hidden");
      });

      buttons.forEach(function(b){
        b.classList.remove("bg-blue-500/10", "text-blue-400","text-slate-300", "hover:bg-slate-800");
      });

      let secId = btn.getAttribute("data-section");
      document.getElementById(secId).classList.remove("hidden");

      btn.classList.add("bg-blue-500/10", "text-blue-400");
    })
  });
});


//section one ==> Today in Space
imgDate("2025-12-03")
async function imgDate(date){
    let infor =await  fetch(`https://api.nasa.gov/planetary/apod?api_key=iR3KHp7HFC7XNh8osPY7tDMDJ5ghBuzleZBzLO2m&date=${date}`)
    let data =await infor.json()
    return data;
}
let currentURL = "";
btnLoad.addEventListener("click",async function(){
    let selectDate= boxDate.value;
    if(!selectDate) return;
    showSpinner("apod-loading")
    showSpinner("hidd")
    img.classList.add("hidden");
    video.classList.add("hidden");
    hiddOn.classList.add("hidden");
    img.src = "";
    video.src = "";
    let data =await imgDate(selectDate);
    viDate.forEach(el => {
        el.textContent = new Date(data.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric"
        });
        let today = new Date().toLocaleDateString('en-CA'); 
        let dateInput = document.getElementById('apod-date-input');
        dateInput.setAttribute('max', today);
      });    
    titleHead.textContent=data.title
    explan.textContent=data.explanation
    hiddOn.classList.remove("hidden");
    hideSpinner("apod-loading")
    hideSpinner("hidd")
   

    if (data.media_type === "image") {
        img.src = data.url;
        img.classList.remove("hidden");
        video.classList.add("hidden");
      } else if (data.media_type === "video") {
        video.src = data.url;
        video.classList.remove("hidden");
        img.classList.add("hidden");
      };
currentURL = data.url;
})
window.addEventListener("load", function () {
    boxDate.value = new Date().toISOString().split("T")[0];
    btnLoad.click();
  });
  function showSpinner(id) {
    document.getElementById(id).classList.remove("hidden");
  }
  function hideSpinner(id) {
    document.getElementById(id).classList.add("hidden");
  }
btnImg.addEventListener("click", function() {
    if (currentURL) {
        window.open(currentURL, "_blank"); 
    }
});
todayBtn.addEventListener("click", function() {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
  const dateInput = document.getElementById("apod-date-input");
  dateInput.value = today; // نرجع التاريخ لليوم الحالي
  console.log("hell");
  btnLoad.click();
});


//section two ==> Launches
window.addEventListener("DOMContentLoaded", () => {
  launchesBox = document.querySelectorAll(".lunch-box");
  launchesData();
});

async function launchesData() {
  try {
    let res = await fetch("https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    let data = await res.json();
    fillBoxes(data.results);
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: err.message,
    });
  };
};

let launchesBox;
function fillBoxes(launches) {
  for (let i = 0; i < launches.length; i++) {
    if (!launchesBox[i]) break;

    let launch = launches[i];
    let box = launchesBox[i];

    try {
      let img = box.querySelector(".lunImage");
      if (img) img.src = launch.image?.image_url || "images/placeholder.webp";

      let title = box.querySelector(".lanTitle");
      if (title) title.textContent = launch.name || "No Name";

      let desc = box.querySelector(".desc");
      if (desc) desc.textContent = launch.mission?.description || "No Description";

      let Country = box.querySelector(".Country");
      if (Country) Country.textContent = launch.pad?.country?.name || "Unknown";

      let location = box.querySelector(".location");
      if (location) location.textContent = launch.pad?.location?.name || "Unknown";

      let type = box.querySelector(".type");
      if (type) type.textContent = launch.rocket?.configuration?.name || "Unknown";

      let abbrev = box.querySelector(".abbrev");
      if (abbrev) abbrev.textContent = launch.status?.abbrev || "Unknown";

      let company = box.querySelector(".sp-1");
      if (company) company.textContent = launch.launch_service_provider?.name || "Unknown";

let dayEl = box.querySelector(".day");
if (dayEl && launch.net) {
  let launchDate = new Date(launch.net);
  dayEl.textContent = launchDate.toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"});
}

let timeEl = box.querySelector(".time");
if (timeEl && launch.net) {
  let launchTime = new Date(launch.net);
  timeEl.textContent = launchTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12 :true})+ " " +"UTC";
}
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: err.message,
      });
    }
  };
};



//section three ==> Planets
let allPlanet=[];

loadPlanet()
async function loadPlanet(){
  try{
let resa =await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
let data =await resa.json();
allPlanet =data.bodies; 
iniPlant()

  }
  catch (err) {
    console.error("Error loading planets:", err);
  }
}

function iniPlant(){
  planetcards.forEach(card =>{
    card.addEventListener("click",() =>{
  let planetId =card.dataset.planetId;
  console.log(planetId);
  let planet =allPlanet.find(p =>p.id===planetId);
  if(planet){
    showplanet(planet)
  }
    })
  })
}

function showplanet(planet){
  document.getElementById("planet-detail-name").textContent = planet.englishName;
  document.getElementById("planet-detail-image").src = `images/${planet.id}.png`;
  document.getElementById("planet-body-type").textContent =planet.type || "";
  document.getElementById("planet-detail-description").textContent = planet.description || "";
  let millionsKm = planet.semimajorAxis / 1e3 / 1000; 
  document.getElementById("planet-distance").textContent = millionsKm.toFixed(1) + "M km";
  let au = planet.semimajorAxis / 149597870700;
  document.querySelectorAll("au").textContent = au.toFixed(2) + " AU";
  document.getElementById("planet-radius").textContent = planet.meanRadius +" km"|| "";
  document.getElementById("planet-mass").textContent = planet.mass ? `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`:"N/A";
  document.getElementById("planet-density").textContent = planet.density + " g/cm³" || "";
  document.getElementById("planet-orbital-period").textContent =planet.sideralOrbit + " days" || " days";
  document.getElementById("planet-rotation").textContent =planet.sideralRotation + " hours" || " hours";
  document.getElementById("planet-moons").textContent =planet.moons ? planet.moons.length : 0;
  document.getElementById("planet-gravity").textContent =planet.gravity + " m/s²"  || "";
  document.getElementById("planet-discoverer").textContent =planet.discoveredBy || "Known since antiquity";
  document.getElementById("planet-discovery-date").textContent =planet.discoveryDate || "Ancient times";
  document.getElementById("planet-volume").textContent =planet.vol? `${planet.vol.volValue} × 10^${planet.vol.volExponent} km³`: "N/A";
  document.getElementById("FactsMass").textContent = planet.mass ? `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`:"N/A";
  document.getElementById("FactsGravity").textContent = planet.gravity + " m/s²" || "";
  document.getElementById("FactsDensity").textContent =  planet.density + " g/cm³" || "";
  document.getElementById("FactsAxial").textContent =  planet.axialTilt + "°" || "";
  document.getElementById("Axial Tilt").textContent =  planet.axialTilt + "°" || "";
  document.getElementById("planet-perihelion").textContent = millionsKm.toFixed(1) + "M km";
  let Perihelion = planet.Perihelion / 1e6;
  document.getElementById("planet-aphelion").textContent = millionsKm.toFixed(1) + "M km";
  let aphelion = planet.aphelion / 1e6;
  document.getElementById("planet-eccentricity").textContent =  planet.eccentricity || "";
  document.getElementById("planet-inclination").textContent =  planet.inclination + "°" || "";
  document.getElementById("planet-temp").textContent =  planet.avgTemp + "°C" || "";
  document.getElementById("planet-escape").textContent =  planet.escape/1000 + " km/s"|| "";
}


