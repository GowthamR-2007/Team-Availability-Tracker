
const API_URL = "/members";

const memberContainer = document.getElementById("memberContainer");

const totalCount = document.getElementById("totalCount");
const availableCount = document.getElementById("availableCount");
const unavailableCount = document.getElementById("unavailableCount");

let members = [];

// Load members from MongoDB
async function loadMembers() {
    memberContainer.innerHTML = "<p>Loading team members...</p>";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Unable to load members: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid members data received");
        }

        members = data;
        renderMembers();

    } catch (error) {
        memberContainer.innerHTML =
            `<p class="error-message">Failed to load members. Please refresh.</p>`;

        console.error("Load Members Error:", error);
    }
}

// Display member cards
function renderMembers() {
    memberContainer.innerHTML = "";

    members.forEach(member => {
        const card = document.createElement("div");

        card.className = `member-card ${
            member.available ? "available" : "unavailable"
        }`;

        card.innerHTML = `
            <h3>${escapeHTML(member.name)}</h3>

            <p class="role">${escapeHTML(member.role)}</p>

            <div class="member-footer">
                <span class="status">
                    ${member.available ? "Available" : "Unavailable"}
                </span>

                <label class="switch">
                    <input
                        type="checkbox"
                        ${member.available ? "checked" : ""}
                        aria-label="Change availability for ${escapeHTML(member.name)}"
                    >
                    <span class="slider"></span>
                </label>
            </div>
        `;

        const toggle = card.querySelector("input");

        toggle.addEventListener("change", () => {
            updateAvailability(member._id, toggle.checked, toggle);
        });

        memberContainer.appendChild(card);
    });

    updateCounts();
}

// Safely display text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Update availability in MongoDB
async function updateAvailability(id, newStatus, toggle) {
    const previousStatus = !newStatus;

    toggle.disabled = true;

    try {
        const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                available: newStatus
            })
        });

        if (!response.ok) {
            throw new Error(`Failed to update availability: ${response.status}`);
        }

        const updatedMember = await response.json();

        members = members.map(member =>
            member._id === id ? updatedMember : member
        );

        renderMembers();

    } catch (error) {
        toggle.checked = previousStatus;

        alert("Update failed! Please try again.");

        console.error("Update Availability Error:", error);

    } finally {
        toggle.disabled = false;
    }
}

// Update dashboard counts
function updateCounts() {
    const total = members.length;

    const available = members.filter(
        member => member.available === true
    ).length;

    const unavailable = total - available;

    totalCount.textContent = total;
    availableCount.textContent = available;
    unavailableCount.textContent = unavailable;
}

// Start application
loadMembers();
