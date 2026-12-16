// SERUM DIAGNOSIS - Contact Form

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.querySelector("#contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);

        const name = formData.get("name") || "";
        const phone = formData.get("phone") || "";
        const email = formData.get("email") || "";
        const subject = formData.get("subject") || "";
        const message = formData.get("message") || "";

        const whatsappNumber = "919XXXXXXXXX"; // Apna WhatsApp number dalein

        const whatsappMessage = `
*SERUM DIAGNOSIS - Contact Enquiry*

Name: ${name}
Phone: ${phone}
Email: ${email}
Subject: ${subject}

Message:
${message}
        `;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

        const status = document.querySelector("#contactStatus");

        if (status) {
            status.textContent =
                "WhatsApp opened. Please send your message to complete the enquiry.";
            status.classList.add("success");
        }
    });

});