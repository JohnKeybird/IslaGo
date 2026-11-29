
/* =========================================
   ISLAGO! — BOOKING SYSTEM
   Expanded Philippine Destination Database
========================================= */


/* =========================================
   1. PACKAGE PRICES AND CAPACITY
========================================= */

const packages = {
    solo: {
        name: "IslaGo Solo Saver",
        price: 1299,
        min: 1,
        max: 1
    },

    duo: {
        name: "IslaGo Duo Escape",
        price: 2340,
        min: 2,
        max: 2
    },

    barkada: {
        name: "IslaGo Barkada",
        price: 4680,
        min: 4,
        max: 6
    },

    bigBarkada: {
        name: "IslaGo Big Barkada",
        price: 8740,
        min: 8,
        max: 15
    },

    family: {
        name: "IslaGo Big Family Getaway",
        price: 9570,
        min: 8,
        max: 15
    },

    squad: {
        name: "IslaGo Squad & Family Bundle",
        price: 17870,
        min: 16,
        max: 25
    }
};


/* =========================================
   2. EXPANDED DESTINATION DATABASE

   Homepage showcase destinations are separate.
   This database controls BOOKABLE destinations.
========================================= */

const destinations = {

    /* =====================================
       LUZON
    ===================================== */

    luzon: {

        "Palawan": [
            "El Nido",
            "Coron",
            "Puerto Princesa",
            "San Vicente",
            "Port Barton",
            "Balabac",
            "Cuyo Islands",
            "Taytay",
            "Linapacan"
        ],

        "Mindoro": [
            "Puerto Galera",
            "White Beach",
            "Apo Reef",
            "Sablayan",
            "Bulalacao",
            "Tamaraw Falls"
        ],

        "Batanes": [
            "Basco",
            "Sabtang Island",
            "Itbayat Island",
            "Mahatao",
            "Ivana",
            "Uyugan"
        ],

        "Masbate": [
            "Masbate City",
            "Ticao Island",
            "Burias Island",
            "Mandaon"
        ],

        "Camarines Sur": [
            "Caramoan",
            "CWC",
            "Lake Buhi",
            "Atulayan Island",
            "Nabua"
        ],

        "Camarines Norte": [
            "Calaguas Islands",
            "Mercedes Islands",
            "Bagasbas Beach"
        ],

        "Albay": [
            "Legazpi City",
            "Mayon Volcano",
            "Cagraray Island",
            "Misibis Bay",
            "Sumlang Lake"
        ],

        "Sorsogon": [
            "Matnog",
            "Subic Beach",
            "Bulusan Lake",
            "Donsol",
            "Paguriran Island"
        ],

        "Catanduanes": [
            "Puraran Beach",
            "Binurong Point",
            "Twin Rock Beach",
            "Virac"
        ],

        "Quezon": [
            "Jomalig Island",
            "Cagbalete Island",
            "Alibijaban Island",
            "Borawan Island",
            "Real",
            "Puting Buhangin"
        ],

        "Batangas": [
            "Anilao",
            "Tingloy",
            "Masasa Beach",
            "Matabungkay",
            "Nasugbu",
            "Laiya",
            "Calatagan",
            "Fortune Island"
        ],

        "Cavite": [
            "Tagaytay",
            "Ternate",
            "Maragondon",
            "Corregidor Island"
        ],

        "Laguna": [
            "Pagsanjan Falls",
            "Pandin Lake",
            "Sampaloc Lake",
            "Caliraya Lake",
            "Pila"
        ],

        "Rizal": [
            "Tanay",
            "Daranak Falls",
            "Masungi Georeserve",
            "Palo Alto Falls"
        ],

        "Aurora": [
            "Baler",
            "Dingalan",
            "Dicasalarin Cove",
            "Sabang Beach"
        ],

        "Zambales": [
            "Anawangin Cove",
            "Nagsasa Cove",
            "Potipot Island",
            "Capones Island",
            "Subic Bay",
            "Pundaquit"
        ],

        "Pangasinan": [
            "Hundred Islands",
            "Bolinao",
            "Patapat",
            "Dasol",
            "Cabongaoan Beach"
        ],

        "La Union": [
            "San Juan",
            "Urbiztondo Beach",
            "Bauang",
            "Tangadan Falls"
        ],

        "Ilocos Norte": [
            "Pagudpud",
            "Bangui Windmills",
            "Paoay",
            "Kapurpurawan Rock Formation",
            "Saud Beach"
        ],

        "Ilocos Sur": [
            "Vigan",
            "Calle Crisologo",
            "Santa Maria Church",
            "Cabugao"
        ],

        "Benguet": [
            "Baguio City",
            "Camp John Hay",
            "Mines View Park",
            "Atok",
            "Kabayan"
        ],

        "Ifugao": [
            "Banaue Rice Terraces",
            "Batad Rice Terraces",
            "Hungduan",
            "Mayoyao"
        ],

        "Bataan": [
            "Las Casas Filipinas de Acuzar",
            "Five Fingers Cove",
            "Mt. Samat",
            "Morong Beach"
        ],

        "Bulacan": [
            "Biak-na-Bato",
            "Bustos Dam",
            "Angat River"
        ]

    },


    /* =====================================
       VISAYAS
    ===================================== */

    visayas: {

        "Aklan": [
            "Boracay",
            "White Beach",
            "Puka Beach",
            "Diniwid Beach",
            "Ariel's Point"
        ],

        "Antique": [
            "Malalison Island",
            "Seco Island",
            "Mararison Island",
            "Tibiao",
            "Bugtong Bato Falls"
        ],

        "Capiz": [
            "Roxas City",
            "Baybay Beach",
            "Mantalinga Island"
        ],

        "Iloilo": [
            "Gigantes Islands",
            "Isla de Gigantes",
            "Guimbal",
            "Miagao",
            "Garinfarm",
            "Sicogon Island"
        ],

        "Guimaras": [
            "Alubihod Beach",
            "Guisi Beach",
            "Ave Maria Island",
            "Taklong Island",
            "Jordan"
        ],

        "Cebu": [
            "Moalboal",
            "Oslob",
            "Bantayan Island",
            "Malapascua Island",
            "Kawasan Falls",
            "Mactan",
            "Camotes Islands",
            "Sumilon Island",
            "Sardine Run",
            "Kota Beach"
        ],

        "Bohol": [
            "Panglao",
            "Chocolate Hills",
            "Loboc",
            "Anda",
            "Balicasag Island",
            "Pamilacan Island",
            "Danao Adventure Park",
            "Alona Beach"
        ],

        "Siquijor": [
            "San Juan",
            "Cambugahay Falls",
            "Salagdoong Beach",
            "Paliton Beach",
            "Lazi",
            "Tubod Marine Sanctuary"
        ],

        "Negros Oriental": [
            "Dumaguete",
            "Apo Island",
            "Dauin",
            "Manjuyod Sandbar",
            "Twin Lakes",
            "Valencia"
        ],

        "Negros Occidental": [
            "Lakawon Island",
            "Sipalay",
            "Campomanes Bay",
            "Danjugan Island",
            "The Ruins"
        ],

        "Leyte": [
            "Kalanggaman Island",
            "Tacloban",
            "San Juanico Bridge",
            "Canigao Island",
            "Cuatro Islas"
        ],

        "Southern Leyte": [
            "Limasawa Island",
            "Sogod Bay",
            "Napantao Marine Sanctuary",
            "Hinunangan"
        ],

        "Biliran": [
            "Sambawan Island",
            "Tinago Falls",
            "Ulan-Ulan Falls",
            "Maripipi Island"
        ],

        "Samar": [
            "Sohoton Natural Bridge",
            "Basey",
            "Calbiga Caves",
            "Marabut Marine Park"
        ],

        "Eastern Samar": [
            "Calicoan Island",
            "Guiuan",
            "Homonhon Island",
            "Linao Cave"
        ]

    },


    /* =====================================
       MINDANAO
    ===================================== */

    mindanao: {

        "Surigao del Norte": [
            "Siargao",
            "General Luna",
            "Cloud 9",
            "Sugba Lagoon",
            "Naked Island",
            "Daku Island",
            "Guyam Island",
            "Magpupungko Rock Pools",
            "Sohoton Cove"
        ],

        "Surigao del Sur": [
            "Hinatuan Enchanted River",
            "Britania Islands",
            "Tinuy-an Falls",
            "Cagwait White Beach",
            "Bao-bao Falls"
        ],

        "Camiguin": [
            "White Island",
            "Mantigue Island",
            "Katibawasan Falls",
            "Tuasan Falls",
            "Sunken Cemetery",
            "Ardent Hot Spring"
        ],

        "Davao del Norte": [
            "Samal Island",
            "Kaputian Beach",
            "Talikud Island",
            "Hagimit Falls"
        ],

        "Davao Oriental": [
            "Dahican Beach",
            "Mati",
            "Sleeping Dinosaur Island",
            "Cape San Agustin"
        ],

        "Davao del Sur": [
            "Mount Apo",
            "Davao City",
            "Eden Nature Park"
        ],

        "Misamis Oriental": [
            "Initao",
            "Mantianak Island",
            "Macahambus Cave",
            "Cagayan de Oro"
        ],

        "Misamis Occidental": [
            "Hoyohoy Highland Park",
            "Ozamiz City",
            "Panaon"
        ],

        "Bukidnon": [
            "Dahilayan Adventure Park",
            "Panimahawa Ridge",
            "Lake Apo",
            "Malaybalay"
        ],

        "Lanao del Norte": [
            "Maria Cristina Falls",
            "Tinago Falls",
            "Iligan City"
        ],

        "Zamboanga del Norte": [
            "Dakak Beach Resort",
            "Dapitan City",
            "Rizal Shrine"
        ],

        "Zamboanga City": [
            "Great Santa Cruz Island",
            "Once Islas",
            "Paseo del Mar",
            "Pasonanca Park"
        ],

        "Dinagat Islands": [
            "San Jose",
            "Basilisa",
            "Lake Bababu",
            "Pangabangan Island"
        ],

        "Agusan del Sur": [
            "Agusan Marsh Wildlife Sanctuary",
            "Lake Bababu"
        ],

        "Tawi-Tawi": [
            "Bongao",
            "Bud Bongao",
            "Panampangan Island",
            "Sibutu"
        ]

    }

};


/* =========================================
   3. REGION PRICE MULTIPLIERS

   Existing pricing model preserved.
========================================= */

const regionMultipliers = {
    luzon: 1,
    visayas: 2,
    mindanao: 3
};


/* =========================================
   4. GET FORM ELEMENTS
========================================= */

const bookingForm = document.getElementById("bookingForm");

const packageSelect = document.getElementById("package");
const regionSelect = document.getElementById("region");
const islandSelect = document.getElementById("island");
const destinationSelect = document.getElementById("destination");

const travelersInput = document.getElementById("travelers");
const travelDateInput = document.getElementById("travelDate");

const bookingMessage = document.getElementById("bookingMessage");


/* =========================================
   5. GET SUMMARY ELEMENTS
========================================= */

const summaryPackage = document.getElementById("summaryPackage");
const summaryDestination = document.getElementById("summaryDestination");
const summaryTravelers = document.getElementById("summaryTravelers");
const summaryDate = document.getElementById("summaryDate");
const summaryPrice = document.getElementById("summaryPrice");


/* =========================================
   6. CURRENT BOOKING PRICE
========================================= */

let calculatedPrice = 0;


/* =========================================
   7. DATE VALIDATION
========================================= */

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

travelDateInput.min = localToday;


/* =========================================
   8. RESET DESTINATION SELECTS
========================================= */

function resetIslandSelect() {

    islandSelect.innerHTML =
        '<option value="">Select an island / province</option>';

    islandSelect.disabled = true;

    resetDestinationSelect();

}


function resetDestinationSelect() {

    destinationSelect.innerHTML =
        '<option value="">Select a destination</option>';

    destinationSelect.disabled = true;

}


/* =========================================
   9. POPULATE ISLAND / PROVINCE OPTIONS
========================================= */

regionSelect.addEventListener("change", function () {

    const selectedRegion = this.value;

    resetIslandSelect();

    if (!selectedRegion || !destinations[selectedRegion]) {

        updateSummary();

        return;

    }

    const availableIslands = Object.keys(
        destinations[selectedRegion]
    );

    availableIslands.forEach(island => {

        const option = document.createElement("option");

        option.value = island;
        option.textContent = island;

        islandSelect.appendChild(option);

    });

    islandSelect.disabled = false;

    updateSummary();

});


/* =========================================
   10. POPULATE SPECIFIC DESTINATIONS
========================================= */

islandSelect.addEventListener("change", function () {

    const selectedRegion = regionSelect.value;
    const selectedIsland = this.value;

    resetDestinationSelect();

    if (
        !selectedRegion ||
        !selectedIsland ||
        !destinations[selectedRegion][selectedIsland]
    ) {

        updateSummary();

        return;

    }

    const availablePlaces =
        destinations[selectedRegion][selectedIsland];

    availablePlaces.forEach(place => {

        const option = document.createElement("option");

        option.value = place;
        option.textContent = place;

        destinationSelect.appendChild(option);

    });

    destinationSelect.disabled = false;

    updateSummary();

});


/* =========================================
   11. CALCULATE PACKAGE PRICE
========================================= */

function calculatePrice() {

    const selectedPackage = packages[packageSelect.value];

    const selectedRegion = regionSelect.value;

    if (!selectedPackage || !selectedRegion) {
        return 0;
    }

    const multiplier = regionMultipliers[selectedRegion];

    if (!multiplier) {
        return 0;
    }

    return selectedPackage.price * multiplier;

}


/* =========================================
   12. FORMAT CURRENCY
========================================= */

function formatCurrency(amount) {

    return "₱" + amount.toLocaleString("en-PH");

}



function updateSummary() {

    // Keep the calculated price updated.
    calculatedPrice = calculatePrice();

    // Update summary only if the elements exist.
    if (summaryPackage) {
        const selectedPackage = packages[packageSelect.value];

        summaryPackage.textContent = selectedPackage
            ? selectedPackage.name
            : "Not selected";
    }

    if (summaryDestination) {
        summaryDestination.textContent =
            destinationSelect.value || "Not selected";
    }

    if (summaryTravelers) {
        summaryTravelers.textContent =
            travelersInput.value || "1";
    }

    if (summaryDate) {
        summaryDate.textContent = travelDateInput.value
            ? new Date(
                travelDateInput.value + "T00:00:00"
              ).toLocaleDateString("en-PH", {
                month: "short",
                day: "numeric",
                year: "numeric"
              })
            : "Not selected";
    }

    if (summaryPrice) {
        summaryPrice.textContent = calculatedPrice > 0
            ? formatCurrency(calculatedPrice)
            : "₱0";
    }

}



/* =========================================
   14. PACKAGE CAPACITY
========================================= */

packageSelect.addEventListener("change", function () {

    const selectedPackage = packages[this.value];

    if (selectedPackage) {

        travelersInput.min = selectedPackage.min;
        travelersInput.max = selectedPackage.max;

        travelersInput.value = selectedPackage.min;

    } else {

        travelersInput.min = 1;
        travelersInput.max = 25;

        travelersInput.value = 1;

    }

    updateSummary();

});


/* =========================================
   15. SUMMARY EVENT LISTENERS
========================================= */

regionSelect.addEventListener("change", updateSummary);

destinationSelect.addEventListener("change", updateSummary);

travelersInput.addEventListener("input", updateSummary);

travelDateInput.addEventListener("change", updateSummary);


/* =========================================
   16. LOAD PACKAGE FROM URL
========================================= */

const urlParams = new URLSearchParams(window.location.search);

const packageFromUrl = urlParams.get("package");

const packageNameToValue = {

    "IslaGo Solo Saver": "solo",

    "IslaGo Duo Escape": "duo",

    "IslaGo Barkada": "barkada",

    "IslaGo Big Barkada": "bigBarkada",

    "IslaGo Big Family Getaway": "family",

    "IslaGo Squad & Family Bundle": "squad"

};


if (packageFromUrl && packageNameToValue[packageFromUrl]) {

    packageSelect.value = packageNameToValue[packageFromUrl];

    packageSelect.dispatchEvent(new Event("change"));

}


/* =========================================
   17. INITIAL SUMMARY
========================================= */

updateSummary();



/* =========================================
   18. SUBMIT BOOKING
   Google Sheets Integration
========================================= */

bookingForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    bookingMessage.textContent = "";

    const submitButton = bookingForm.querySelector(
        'button[type="submit"]'
    );

    // GET SELECTED PACKAGE

    const selectedPackage = packages[packageSelect.value];

    const travelers = Number(travelersInput.value);


    // VALIDATE PACKAGE

    if (!selectedPackage) {

        bookingMessage.textContent =
            "Please select a tour package.";

        return;

    }


    // VALIDATE DESTINATION

    if (
        !regionSelect.value ||
        !islandSelect.value ||
        !destinationSelect.value
    ) {

        bookingMessage.textContent =
            "Please complete your destination selection.";

        return;

    }


    // VALIDATE TRAVELER COUNT

    if (
        !Number.isInteger(travelers) ||
        travelers < selectedPackage.min ||
        travelers > selectedPackage.max
    ) {

        bookingMessage.textContent =
            `This package requires ${selectedPackage.min}` +
            (
                selectedPackage.min !== selectedPackage.max
                    ? ` to ${selectedPackage.max}`
                    : ""
            ) +
            " traveler(s).";

        return;

    }


    // VALIDATE TRAVEL DATE

    if (
        !travelDateInput.value ||
        travelDateInput.value < localToday
    ) {

        bookingMessage.textContent =
            "Please choose a valid future travel date.";

        return;

    }


    // VALIDATE PRICE

    if (calculatedPrice <= 0) {

        bookingMessage.textContent =
            "Please complete your package and region selection.";

        return;

    }


    // COLLECT BOOKING DETAILS

    const booking = {

        package: selectedPackage.name,

        packageKey: packageSelect.value,

        region: regionSelect.options[
            regionSelect.selectedIndex
        ].text,

        regionKey: regionSelect.value,

        island: islandSelect.value,

        destination: destinationSelect.value,

        travelers: travelers,

        travelDate: travelDateInput.value,

        customerName: document.getElementById("customerName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        requests: document.getElementById("requests").value.trim(),

        totalPrice: calculatedPrice

    };


    // GENERATE UNIQUE BOOKING REFERENCE

    booking.bookingReference =
        "IG-" +
        Date.now().toString(36).toUpperCase() +
        "-" +
        Math.random().toString(36).substring(2, 7).toUpperCase();


    // SAVE LOCAL BACKUP

    try {

        localStorage.setItem(
            "islagoBooking",
            JSON.stringify(booking)
        );

    } catch (error) {

        bookingMessage.textContent =
            "Unable to save your booking locally. Please check your browser storage.";

        return;

    }


    // PREVENT MULTIPLE SUBMISSIONS

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "SENDING BOOKING...";
    }

    bookingMessage.textContent =
        "Submitting your booking. Please wait...";


    // SEND BOOKING TO GOOGLE SHEETS

    try {

        await fetch(
            "https://script.google.com/macros/s/AKfycbxuNpSAvcCA2KqV51JHpjqGT7cKQQNxMQUe20icCukMIAtFKpLpPZSyOMX3CyGUMvqwEg/exec",
            {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify(booking)
            }
        );

        // CONTINUE TO EXISTING SUMMARY PAGE

        window.location.href = "summary.html";

    } catch (error) {

        console.error(
            "Google Sheets submission error:",
            error
        );

        bookingMessage.textContent =
            "We couldn't send your booking to Google Sheets. Your booking is saved locally. Please try again.";

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "REVIEW MY BOOKING →";
        }

    }

});

