
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) return;

    // Laboratory WhatsApp Number
    const WHATSAPP_NUMBER = "917461961289";

    // Minimum booking date = Today
    const dateInput = document.getElementById("booking-date");

    const today = new Date();
    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = localDate;

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Validate form
        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        // Collect patient information
        const patientName = document.getElementById("patient-name").value.trim();

        const patientPhone = document.getElementById("patient-phone").value.trim();

        const patientEmail = document.getElementById("patient-email").value.trim();

        const patientAge = document.getElementById("patient-age").value;

        const patientGender = document.getElementById("patient-gender").value;

        const bookingType = document.getElementById("booking-type").value;

        const selectedTest = document.getElementById("selected-test").value;

        const bookingDate = document.getElementById("booking-date").value;

        const bookingTime = document.getElementById("booking-time").value || "Not Selected";

        const patientAddress = document.getElementById("patient-address").value.trim() || "Not Provided";

        const bookingMessage = document.getElementById("booking-message").value.trim() || "No Additional Message";

        // Create booking ID
        const bookingID = "SD" + Date.now().toString().slice(-10);

        // Format date
        const formattedDate = new Date(bookingDate + "T00:00:00")
            .toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            });

        // Prepare WhatsApp Message
        const whatsappMessage = `
*NEW PATIENT BOOKING REQUEST*
━━━━━━━━━━━━━━━━━━━━

*SERUM DIAGNOSIS*
Care • Trust • Accuracy

*Booking ID:* ${bookingID}

*01. PATIENT INFORMATION*

Patient Name: ${patientName}
Mobile Number: ${patientPhone}
Email: ${patientEmail || "Not Provided"}
Age: ${patientAge} Years
Gender: ${patientGender}

*02. TEST INFORMATION*

Booking Type: ${bookingType}
Selected Test/Package: ${selectedTest}
Preferred Date: ${formattedDate}
Preferred Time: ${bookingTime}

*03. ADDITIONAL INFORMATION*

Address: ${patientAddress}

Additional Message:
${bookingMessage}

━━━━━━━━━━━━━━━━━━━━
Booking Status: Pending Confirmation

Please contact the patient to confirm this booking.

*SERUM DIAGNOSIS*
Your Health, Our Priority.
        `.trim();

        // Encode complete message
        const encodedMessage = encodeURIComponent(whatsappMessage);

        // WhatsApp URL
        const whatsappURL =
            "https://wa.me/" + WHATSAPP_NUMBER +
            "?text=" + encodedMessage;

        // Open WhatsApp
        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        // Inform user
        if (!whatsappWindow) {
            alert(
                "WhatsApp could not open. Please allow pop-ups and try again."
            );
            return;
        }

        alert(
            "Your booking details are ready in WhatsApp. Please press SEND to submit your booking request."
        );

    });

});
