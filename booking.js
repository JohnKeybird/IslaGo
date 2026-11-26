
/* =========================================
   ISLAGO! — BOOKING SYSTEM
========================================= */


/* =========================================
   PACKAGE PRICES AND CAPACITY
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
   DESTINATION DATABASE
========================================= */

const destinations = {

    /* =====================================
       LUZON
    ===================================== */

    luzon: {

        "Palawan": [
            "El Nido",
            "Puerto Princesa",
            "San Vicente",
            "Port Barton"
        ],

        "Busuanga": [
            "Coron",
            "Concepcion"
        ],

        "Mindoro": [
            "Puerto Galera",
            "White Beach",
            "Apo Reef"
        ],

        "Batanes": [
            "Basco",
            "Sabtang",
            "Itbayat"
        ],

        "Masbate": [
            "Masbate City",
            "Ticao Island"
        ],

        "Camarines Sur": [
            "Caramoan",
            "CWC"
        ],

        "Quezon": [
            "Jomalig Island",
            "Cagbalete Island"
        ],

        "Batangas": [
            "Anilao",
            "Tingloy",
            "Masasa Beach"
        ],

        "Zambales": [
            "Anawangin Cove",
            "Nagsasa Cove",
            "Potipot Island"
        ]

    },


    /* =====================================
       VISAYAS
    ===================================== */

    visayas: {

        "Aklan": [
            "Boracay",
            "Malay"
        ],

        "Cebu": [
            "Moalboal",
            "Oslob",
            "Bantayan Island",
            "Malapascua Island",
            "Kawasan Falls",
            "Mactan"
        ],

        "Bohol": [
            "Panglao",
            "Chocolate Hills",
            "Loboc",
            "Anda"
        ],

        "Siquijor": [
            "San Juan",
            "Cambugahay Falls",
            "Salagdoong Beach"
        ],

        "Negros Oriental": [
            "Dumaguete",
            "Apo Island",
            "Dauin"
        ],

        "Iloilo": [
            "Gigantes Islands",
            "Isla de Gigantes"
        ],

        "Guimaras": [
            "Alubihod Beach",
            "Guisi Beach"
        ],

        "Leyte": [
            "Kalanggaman Island",
            "Tacloban"
        ],

        "Negros Occidental": [
            "Lakawon Island",
            "Sipalay"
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
            "Sugba Lagoon"
        ],

        "Surigao del Sur": [
            "Hinatuan Enchanted River",
            "Britania Islands"
        ],

        "Camiguin": [
            "White Island",
            "Mantigue Island",
            "Katibawasan Falls"
        ],

        "Davao": [
            "Samal Island",
            "Talicud Island"
        ],

        "Misamis Oriental": [
            "Initao"
        ],

        "Zamboanga": [
            "Great Santa Cruz Island",
            "Once Islas"
        ],

        "Dinagat Islands": [
            "San Jose",
            "Basilisa"
        ]

    }

};


/* =========================================
   REGION PRICE MULTIPLIERS
========================================= */

const regionMultipliers = {
    luzon: 1,
    visayas: 2,
    mindanao: 3
};


/* =========================================
   GET FORM ELEMENTS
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
   GET SUMMARY ELEMENTS
========================================= */

const summaryPackage = document.getElementById("summaryPackage");
const summaryDestination = document.getElementById("summaryDestination");
const summaryTravelers = document.getElementById("summaryTravelers");
const summaryDate = document.getElementById("summaryDate");
const summaryPrice = document.getElementById("summaryPrice");


/* =========================================
   CURRENT BOOKING PRICE
========================================= */

let calculatedPrice = 0;


/* =========================================
   DATE VALIDATION
========================================= */

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

travelDateInput.min = localToday;


/* =========================================
   POPULATE ISLAND OPTIONS
========================================= */

regionSelect.addEventListener("change", function () {

    const selectedRegion = this.value;

    islandSelect.innerHTML =
        '<option value="">Select an island / province</option>';

    destinationSelect.innerHTML =
        '<option value="">Select a destination</option>';

    destinationSelect.disabled = true;

    if (!selectedRegion || !destinations[selectedRegion]) {

        islandSelect.disabled = true;

        updateSummary();

        return;
    }

    islandSelect.disabled = false;

    Object.keys(destinations[selectedRegion]).forEach(island => {

        const option = document.createElement("option");

        option.value = island;
        option.textContent = island;

        islandSelect.appendChild(option);

    });

    updateSummary();

});


/* =========================================
   POPULATE SPECIFIC DESTINATIONS
========================================= */

islandSelect.addEventListener("change", function () {

    const selectedRegion = regionSelect.value;
    const selectedIsland = this.value;

    destinationSelect.innerHTML =
        '<option value="">Select a destination</option>';

    if (!selectedRegion || !selectedIsland) {

        destinationSelect.disabled = true;

        updateSummary();

        return;
    }

    destinationSelect.disabled = false;

    destinations[selectedRegion][selectedIsland].forEach(place => {

        const option = document.createElement("option");

        option.value = place;
        option.textContent = place;

        destinationSelect.appendChild(option);

    });

    updateSummary();

});


/* =========================================
   CALCULATE PACKAGE PRICE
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
   FORMAT CURRENCY
========================================= */

function formatCurrency(amount) {

    return "₱" + amount.toLocaleString("en-PH");

}


/* =========================================
   UPDATE BOOKING SUMMARY
========================================= */

function updateSummary() {

    const selectedPackage = packages[packageSelect.value];

    calculatedPrice = calculatePrice();


    // PACKAGE

    summaryPackage.textContent = selectedPackage
        ? selectedPackage.name
        : "Not selected";


    // DESTINATION

    summaryDestination.textContent =
        destinationSelect.value || "Not selected";


    // TRAVELERS

    summaryTravelers.textContent =
        travelersInput.value || "1";


    // TRAVEL DATE

    if (travelDateInput.value) {

        const formattedDate = new Date(
            travelDateInput.value + "T00:00:00"
        ).toLocaleDateString("en-PH", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

        summaryDate.textContent = formattedDate;

    } else {

        summaryDate.textContent = "Not selected";

    }


    // TOTAL PRICE

    summaryPrice.textContent = calculatedPrice > 0
        ? formatCurrency(calculatedPrice)
        : "₱0";

}


/* =========================================
   PACKAGE CAPACITY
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
   SUMMARY EVENT LISTENERS
========================================= */

regionSelect.addEventListener("change", updateSummary);

destinationSelect.addEventListener("change", updateSummary);

travelersInput.addEventListener("input", updateSummary);

travelDateInput.addEventListener("change", updateSummary);


/* =========================================
   LOAD PACKAGE FROM URL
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
   INITIAL SUMMARY
========================================= */

updateSummary();


/* =========================================
   SUBMIT BOOKING
========================================= */

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    bookingMessage.textContent = "";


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


    // REDIRECT TO BOOKING SUMMARY

    const query = new URLSearchParams(booking);

    window.location.href = "summary.html?" + query.toString();

});
