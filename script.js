const opportunities = [
    {
        id: 1,
        name: "10,000 School Uniforms",
        category: "School Uniforms",
        quantity: "10,000 units",
        budget: "৳650 / unit",
        location: "Dhaka",
        deadline: "30 days",
        match: "94%"
    },
    {
        id: 2,
        name: "4,500 Corporate Polo Shirts",
        category: "Corporate Apparel",
        quantity: "4,500 units",
        budget: "৳520 / unit",
        location: "Gazipur",
        deadline: "21 days",
        match: "88%"
    },
    {
        id: 3,
        name: "7,500 Sports Jerseys",
        category: "Sportswear",
        quantity: "7,500 units",
        budget: "৳720 / unit",
        location: "Narayanganj",
        deadline: "28 days",
        match: "91%"
    },
    {
        id: 4,
        name: "3,000 Hotel Bedsheet Sets",
        category: "Home Textiles",
        quantity: "3,000 sets",
        budget: "৳880 / set",
        location: "Dhaka",
        deadline: "35 days",
        match: "86%"
    },
    {
        id: 5,
        name: "6,000 Event T-Shirts",
        category: "Corporate Apparel",
        quantity: "6,000 units",
        budget: "৳410 / unit",
        location: "Savar",
        deadline: "18 days",
        match: "83%"
    }
];

let orderCount = 1028;
let disruptionTriggered = false;
let currentProgress = 62;

const suppliers = [
    { name: "Rahman Apparel", allocation: 900, progress: 82, status: "On track" },
    { name: "Mitali Garments", allocation: 850, progress: 74, status: "On track" },
    { name: "Safa Fashion", allocation: 800, progress: 69, status: "On track" },
    { name: "Nahar Textiles", allocation: 750, progress: 65, status: "On track" },
    { name: "Dream Stitch", allocation: 700, progress: 61, status: "On track" },
    { name: "Bismillah Apparel", allocation: 650, progress: 59, status: "On track" },
    { name: "Urban Stitch", allocation: 600, progress: 57, status: "On track" },
    { name: "Style Craft", allocation: 550, progress: 54, status: "On track" }
];

const activities = [
    ["Order created", "Oikotan received a new production opportunity."],
    ["AI matching completed", "12 businesses matched to order requirements."],
    ["Coalition formed", "Production split optimized across the network."],
    ["Rahman Apparel", "900 units allocated and production started."],
    ["Mitali Garments", "850 units allocated and production started."]
];

function showToast(title, message) {
    const container = document.getElementById("toast-container");

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <strong>${title}</strong>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3500);
}

function hideAllViews() {
    document.querySelectorAll(".app-view").forEach(view => {
        view.classList.add("hidden");
    });
}

function showView(viewName) {
    if (viewName === "home") {
        hideAllViews();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
        return;
    }

    hideAllViews();

    const target = document.getElementById(`${viewName}-view`);

    if (!target) {
        return;
    }

    target.classList.remove("hidden");

    setTimeout(() => {
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 30);

    document.getElementById("mobile-nav").classList.remove("active");
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-view]");

    if (!button) {
        return;
    }

    event.preventDefault();

    showView(button.dataset.view);
});

document.querySelectorAll(".nav-links a, .footer-links a").forEach(link => {
    link.addEventListener("click", () => {
        hideAllViews();
    });
});

const mobileMenu = document.getElementById("mobile-menu");
const mobileNav = document.getElementById("mobile-nav");

mobileMenu.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
});

function renderOpportunityPreview() {
    const container = document.getElementById("opportunity-preview");

    container.innerHTML = opportunities.slice(0, 3).map(opportunity => `
        <article class="opportunity-card">
            <div class="opportunity-card-top">
                <span class="category">${opportunity.category}</span>
                <span class="opportunity-status">OPEN</span>
            </div>

            <h3>${opportunity.name}</h3>

            <div class="opportunity-meta">
                <div>
                    <span>Quantity</span>
                    <strong>${opportunity.quantity}</strong>
                </div>
                <div>
                    <span>Deadline</span>
                    <strong>${opportunity.deadline}</strong>
                </div>
                <div>
                    <span>Budget</span>
                    <strong>${opportunity.budget}</strong>
                </div>
                <div>
                    <span>Location</span>
                    <strong>${opportunity.location}</strong>
                </div>
            </div>

            <button class="ghost-button opportunity-join" data-id="${opportunity.id}">
                Join this opportunity
            </button>
        </article>
    `).join("");
}

function renderOpportunities() {
    const container = document.getElementById("opportunity-list");
    const search = document.getElementById("opportunity-search").value.toLowerCase();
    const category = document.getElementById("category-filter").value;

    const filtered = opportunities.filter(opportunity => {
        const matchesSearch =
            opportunity.name.toLowerCase().includes(search) ||
            opportunity.category.toLowerCase().includes(search) ||
            opportunity.location.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" ||
            opportunity.category === category;

        return matchesSearch && matchesCategory;
    });

    if (!filtered.length) {
        container.innerHTML = `
            <div class="business-opportunity">
                <div>
                    <h3>No matching opportunities</h3>
                    <p>Try changing your search or category filter.</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(opportunity => `
        <article class="business-opportunity">
            <div>
                <span class="category">${opportunity.category}</span>
                <h3>${opportunity.name}</h3>
                <p>${opportunity.location} · ${opportunity.deadline} · AI match ${opportunity.match}</p>

                <div class="business-details">
                    <div>
                        <span>Quantity</span>
                        <strong>${opportunity.quantity}</strong>
                    </div>
                    <div>
                        <span>Budget</span>
                        <strong>${opportunity.budget}</strong>
                    </div>
                    <div>
                        <span>Location</span>
                        <strong>${opportunity.location}</strong>
                    </div>
                </div>
            </div>

            <button class="primary-button opportunity-join" data-id="${opportunity.id}">
                Join network
            </button>
        </article>
    `).join("");
}

document.getElementById("opportunity-search").addEventListener("input", renderOpportunities);

document.getElementById("category-filter").addEventListener("change", renderOpportunities);

document.addEventListener("click", event => {
    const joinButton = event.target.closest(".opportunity-join");

    if (!joinButton) {
        return;
    }

    const opportunity = opportunities.find(
        item => item.id === Number(joinButton.dataset.id)
    );

    if (!opportunity) {
        return;
    }

    showToast(
        "Application submitted",
        `Your business has been added to the matching pool for ${opportunity.name}.`
    );

    joinButton.textContent = "Applied ✓";
    joinButton.disabled = true;
});

document.getElementById("order-form").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("order-name").value;
    const quantity = Number(document.getElementById("order-quantity").value);
    const category = document.getElementById("order-category").value;

    const estimatedBusinesses = Math.max(
        4,
        Math.ceil(quantity / 850)
    );

    const capacity = Math.min(
        98,
        Math.round((quantity / (estimatedBusinesses * 850)) * 100)
    );

    document.querySelector("#ai-result strong").textContent =
        `${estimatedBusinesses} businesses · ${capacity}% coverage`;

    orderCount++;

    showToast(
        "AI network generated",
        `${estimatedBusinesses} businesses matched for ${name || category}.`
    );

    setTimeout(() => {
        showView("dashboard");
        showToast(
            "Coalition ready",
            `Order #OK-${orderCount} has been distributed across the network.`
        );
    }, 1000);
});

document.getElementById("update-capacity").addEventListener("click", () => {
    const capacityElement = document.getElementById("business-capacity");
    const bar = document.getElementById("business-capacity-bar");

    const current = parseInt(
        capacityElement.textContent.replace(/[^\d]/g, "")
    );

    const updated = current === 1200 ? 1800 : 1200;

    capacityElement.textContent = `${updated.toLocaleString()} units`;
    bar.style.width = updated === 1800 ? "72%" : "48%";

    showToast(
        "Capacity updated",
        `Your available capacity is now ${updated.toLocaleString()} units.`
    );
});

function renderSuppliers() {
    const container = document.getElementById("supplier-table");

    container.innerHTML = `
        <div class="supplier-row">
            <div>Supplier</div>
            <div>Allocation</div>
            <div>Progress</div>
            <div>Status</div>
        </div>

        ${suppliers.map(supplier => `
            <div class="supplier-row">
                <div class="supplier-name">${supplier.name}</div>
                <div>${supplier.allocation} units</div>
                <div>${supplier.progress}%</div>
                <div class="supplier-status ${supplier.status === "At risk" ? "warning" : ""} ${supplier.status === "Disrupted" ? "danger" : ""}">
                    ${supplier.status}
                </div>
            </div>
        `).join("")}
    `;
}

function renderActivities() {
    const container = document.getElementById("activity-list");

    container.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <span class="activity-dot"></span>
            <div>
                <strong>${activity[0]}</strong>
                <span>${activity[1]}</span>
            </div>
        </div>
    `).join("");
}

function simulateDisruption() {
    if (disruptionTriggered) {
        return;
    }

    disruptionTriggered = true;

    const disruptedSupplier = suppliers[4];
    disruptedSupplier.status = "Disrupted";
    disruptedSupplier.progress = 61;

    suppliers[0].allocation += 120;
    suppliers[1].allocation += 110;
    suppliers[2].allocation += 90;

    activities.unshift(
        [
            "Supplier disruption detected",
            `${disruptedSupplier.name} became unavailable.`
        ],
        [
            "AI reallocation triggered",
            "Oikotan redistributed 320 affected units across 3 suppliers."
        ],
        [
            "Deadline protected",
            "Network capacity remains sufficient to complete the order."
        ]
    );

    document.getElementById("dashboard-alert").innerHTML = `
        <div class="alert-icon">✓</div>
        <div>
            <strong>Disruption resolved automatically</strong>
            <span>Oikotan reallocated affected production without changing the deadline.</span>
        </div>
        <span class="alert-status">RESOLVED</span>
    `;

    document.getElementById("dashboard-alert").style.borderColor =
        "rgba(66,213,163,.25)";

    document.getElementById("dash-risk").textContent = "MEDIUM";
    document.getElementById("dash-suppliers").textContent = "11 + 3";
    document.getElementById("production-count").textContent = "6,200";
    document.getElementById("production-bar").style.width = "62%";

    renderSuppliers();
    renderActivities();

    showToast(
        "Network rebalanced",
        "320 units were automatically reallocated. Deadline remains protected."
    );
}

document.getElementById("simulate-disruption").addEventListener(
    "click",
    simulateDisruption
);

renderOpportunityPreview();
renderOpportunities();
renderSuppliers();
renderActivities();

document.getElementById("order-deadline").value =
    new Date(Date.now() + 30 * 86400000)
        .toISOString()
        .split("T")[0];