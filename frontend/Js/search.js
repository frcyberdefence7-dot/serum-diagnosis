// SERUM DIAGNOSIS - Test Search and Filter

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.querySelector("#testSearch");
    const categoryFilter = document.querySelector("#categoryFilter");
    const testContainer = document.querySelector("#testContainer");

    if (!testContainer || typeof labTests === "undefined") return;

    function filterTests() {
        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        const filteredTests = labTests.filter(test => {

            const matchesSearch =
                test.name.toLowerCase().includes(searchText) ||
                test.category.toLowerCase().includes(searchText) ||
                test.description.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                test.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        displayTests(filteredTests);
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterTests);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterTests);
    }

});