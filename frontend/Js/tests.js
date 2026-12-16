// SERUM DIAGNOSIS - Tests Data and Display

const labTests = [
    {
        name: "CBC (Complete Blood Count)",
        category: "Hematology",
        price: 350,
        description: "A blood test used to evaluate overall health and detect various disorders.",
        image: "assets/images/tests/cbc.jpg"
    },
    {
        name: "Liver Function Test",
        category: "Biochemistry",
        price: 650,
        description: "Evaluates liver health and checks liver enzymes and proteins.",
        image: "assets/images/tests/lft.jpg"
    },
    {
        name: "Kidney Function Test",
        category: "Biochemistry",
        price: 600,
        description: "Checks kidney function through blood parameters.",
        image: "assets/images/tests/kft.jpg"
    },
    {
        name: "Thyroid Profile",
        category: "Hormones",
        price: 500,
        description: "Measures thyroid hormones to evaluate thyroid function.",
        image: "assets/images/tests/thyroid.jpg"
    },
    {
        name: "Vitamin D",
        category: "Vitamins",
        price: 900,
        description: "Measures vitamin D levels in the blood.",
        image: "assets/images/tests/vitamin-d.jpg"
    },
    {
        name: "HbA1c",
        category: "Diabetes",
        price: 450,
        description: "Measures average blood glucose levels over the past few months.",
        image: "assets/images/tests/hba1c.jpg"
    },
    {
        name: "Lipid Profile",
        category: "Biochemistry",
        price: 550,
        description: "Measures cholesterol and triglyceride levels.",
        image: "assets/images/tests/lipid.jpg"
    },
    {
        name: "Urine Routine",
        category: "Clinical Pathology",
        price: 150,
        description: "Routine urine examination for common health indicators.",
        image: "assets/images/tests/urine.jpg"
    }
];

function displayTests(tests = labTests) {
    const testContainer = document.querySelector("#testContainer");

    if (!testContainer) return;

    testContainer.innerHTML = "";

    if (tests.length === 0) {
        testContainer.innerHTML = `
            <div class="empty-state">
                <h3>No tests found</h3>
                <p>Please try another search.</p>
            </div>
        `;
        return;
    }

    tests.forEach((test, index) => {
        const card = document.createElement("article");
        card.className = "test-card";

        card.innerHTML = `
            <div class="test-image">
                <img
                    src="${test.image}"
                    alt="${test.name}"
                    loading="lazy"
                    onerror="this.src='assets/images/test-placeholder.jpg'"
                >
            </div>

            <div class="test-content">
                <span class="test-category">${test.category}</span>
                <h3>${test.name}</h3>
                <p>${test.description}</p>

                <div class="test-card-bottom">
                    <strong>₹${test.price}</strong>
                    <a href="booking.html?test=${encodeURIComponent(test.name)}"
                       class="btn btn-primary">
                       Book Now
                    </a>
                </div>
            </div>
        `;

        testContainer.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    displayTests();
});