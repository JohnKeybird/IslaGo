
document.addEventListener("DOMContentLoaded", () => {

    // GET SAVED BOOKING DETAILS
    const savedBooking = localStorage.getItem("islagoBooking");

    // RETURN TO BOOKING PAGE IF NO DATA EXISTS
    if (!savedBooking) {
        alert("No booking details found. Please complete your booking first.");
        window.location.href = "booking.html";
        return;
    }

    const booking = JSON.parse(savedBooking);

    // HELPER: DISPLAY TEXT SAFELY
    function displayValue(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value || "—";
        }
    }

    // FORMAT PRICE
    function formatCurrency(price) {
        return Number(price || 0).toLocaleString("en-PH", {
            style: "currency",
            currency: "PHP",
            minimumFractionDigits: 2
        });
    }

    // FORMAT TRAVEL DATE
    const formattedDate = booking.travelDate
        ? new Date(booking.travelDate + "T00:00:00").toLocaleDateString(
            "en-PH",
            {
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        )
        : "—";

        // DISPLAY TRIP DETAILS
        displayValue("summaryPackage", booking.package);
        displayValue("summaryRegion", booking.region);
        displayValue("summaryIsland", booking.island);
        displayValue("summaryDestination", booking.destination);
        displayValue("summaryTravelers", booking.travelers);
        displayValue("summaryDate", formattedDate);

        // DISPLAY CUSTOMER INFORMATION
        displayValue("summaryName", booking.customerName);
        displayValue("summaryEmail", booking.email);
        displayValue("summaryPhone", booking.phone);
        displayValue("summaryRequests", booking.requests || "None");

        // DISPLAY TOTAL PRICE
        displayValue("summaryTotal", formatCurrency(booking.totalPrice));

        // DISPLAY BOOKING REFERENCE
        displayValue("bookingReference", booking.bookingReference || "Unavailable");

        // GENERATE BOOKING QR CODE
        const qrContainer = document.getElementById("qrCode");

        if (qrContainer && booking.bookingReference && typeof QRCode !== "undefined") {
            qrContainer.innerHTML = "";

            new QRCode(qrContainer, {
                text: JSON.stringify({
                    bookingReference: booking.bookingReference
                }),
                width: 180,
                height: 180,
                colorDark: "#17343b",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
        }

    // EDIT BOOKING
    document.getElementById("editBooking").addEventListener("click", () => {
        window.location.href = "booking.html";
    });

    // CONFIRM BOOKING
    document.getElementById("confirmBooking").addEventListener("click", () => {
        alert(
            "Your booking details have been reviewed!\n\n" +
            "This is a demonstration only. Your booking has not yet been submitted to a booking system."
        );
    });

});
