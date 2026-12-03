const searchInput = document.getElementById("searchInput");
const opportunityCards = document.querySelectorAll(".opportunity-card");
const profileButton = document.getElementById("profileButton");

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();

    opportunityCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        card.style.display = name.includes(query) ? "block" : "none";
    });
});

profileButton.addEventListener("click", () => {
    alert("Account dashboard coming soon.");
});

document.querySelectorAll(".primary-button").forEach(button => {
    button.addEventListener("click", () => {
        if (button.textContent.trim() === "Post an opportunity") {
            alert("Opportunity creation coming soon.");
        }
    });
});