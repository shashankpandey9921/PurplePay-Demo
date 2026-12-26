
let balance = 25000;
let userName = "Demo User";
let balanceVisible = true;
let activities = [];

function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function updateBalance() {
    const text = balanceVisible ? money(balance) : "₹••••••";
    document.getElementById("balance").textContent = text;
    document.getElementById("bankBalance").textContent = money(balance);
}

function toggleBalance() {
    balanceVisible = !balanceVisible;
    updateBalance();
}

function editBalance() {
    const value = prompt("Enter the new displayed demo balance:", balance);

    if (value === null) return;

    const amount = Number(value);

    if (!Number.isFinite(amount) || amount < 0) {
        notify("Enter a valid amount.");
        return;
    }

    balance = amount;
    updateBalance();
    notify("Demo balance updated.");
}

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const page = document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }

    window.scrollTo(0, 0);
}

function notify(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2500);
}

function simulateAction(name) {
    notify(name + ": Demonstration only. No transaction performed.");
}

function saveProfile() {
    const input = document.getElementById("profileName");
    const name = input.value.trim();

    if (!name) {
        notify("Enter a display name.");
        return;
    }

    userName = name;
    document.getElementById("displayName").textContent = userName + " 👋";
    notify("Demo profile updated.");
}

function resetDemo() {
    if (!confirm("Reset all demonstration settings?")) return;

    balance = 25000;
    userName = "Demo User";
    activities = [];
    balanceVisible = true;

    document.getElementById("profileName").value = "";
    document.getElementById("displayName").textContent = userName + " 👋";

    updateBalance();
    renderActivity();

    notify("Demo settings reset.");
}

function renderActivity() {
    const html = activities.length
        ? activities.map(item =>
            `<div class="activity-item">
                <strong>${item.name}</strong>
                <p>${item.time}</p>
                <small>Demo entry — no money transferred</small>
            </div>`
        ).join("")
        : '<p class="empty">No demonstration entries yet.</p>';

    document.getElementById("recentActivity").innerHTML = html;
    document.getElementById("fullActivity").innerHTML = html;
}

updateBalance();
renderActivity();
