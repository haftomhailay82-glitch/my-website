const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeToggle.textContent = document.body.classList.contains("light") ? "Dark Mode" : "Light Mode";
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        projectItems.forEach((item) => {
            const match = filter === "all" || item.dataset.category === filter;
            item.style.display = match ? "block" : "none";
        });
    });
});

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll("[data-details]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const cardTitle = btn.closest(".project-item").querySelector("h3").textContent;
        modalTitle.textContent = cardTitle;
        modalText.textContent = btn.dataset.details;
        modal.classList.remove("hidden");
    });
});

closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
});

const orderForm = document.getElementById("orderForm");
const requestsList = document.getElementById("requestsList");
const clearRequests = document.getElementById("clearRequests");
const STORAGE_KEY = "haftom_site_requests";

function getRequests() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function renderRequests() {
    const items = getRequests();
    requestsList.innerHTML = "";

    if (items.length === 0) {
        requestsList.innerHTML = "<li>No saved website requests yet.</li>";
        return;
    }

    items.forEach((req) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${req.name}</strong> — ${req.type}<br><small>${req.notes || "No extra notes"}</small>`;
        requestsList.appendChild(li);
    });
}

orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const type = document.getElementById("siteType").value;
    const notes = document.getElementById("siteNotes").value.trim();
    if (!name) return;

    const items = getRequests();
    items.unshift({ name, type, notes });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

    orderForm.reset();
    renderRequests();
});

clearRequests.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    renderRequests();
});

renderRequests();

document.getElementById("sendWhatsApp").addEventListener("click", () => {
    const name = document.getElementById("clientName").value.trim() || "Client";
    const type = document.getElementById("siteType").value;
    const notes = document.getElementById("siteNotes").value.trim() || "None";

    const message = `ሰላም Haftom! አዲስ የድረ-ገጽ ጥያቄ፦%0Aስም፦ ${encodeURIComponent(name)}%0Aዓይነት፦ ${encodeURIComponent(type)}%0Aማስታወሻ፦ ${encodeURIComponent(notes)}`;
    const phone = "251985024202";

    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
});

document.getElementById("copyEmail").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText("haftom@example.com");
        alert("Email copied!");
    } catch {
        alert("haftom@example.com");
    }
});
