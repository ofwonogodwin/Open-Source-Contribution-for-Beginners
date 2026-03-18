const contributorForm = document.getElementById("contributorForm");
const contributorsGrid = document.getElementById("contributorsGrid");

if (contributorForm && contributorsGrid) {
    const dateField = document.getElementById("dateAdded");

    if (dateField && !dateField.value) {
        dateField.value = new Date().toISOString().slice(0, 10);
    }

    contributorForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contributorForm);
        const name = String(formData.get("name") || "").trim();
        const contact = String(formData.get("contact") || "").trim();
        const dateAdded = String(formData.get("dateAdded") || "").trim();

        if (!name || !contact || !dateAdded) {
            return;
        }

        const card = document.createElement("article");
        card.className = "contributor-card";
        card.innerHTML = `
      <h3>${name}</h3>
      <p class="contact">${contact}</p>
      <span class="date">${dateAdded}</span>
    `;

        contributorsGrid.appendChild(card);
        contributorForm.reset();

        if (dateField) {
            dateField.value = new Date().toISOString().slice(0, 10);
        }
    });
}
