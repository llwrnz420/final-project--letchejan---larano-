const defaultSlots = [
  { id: "A1", status: "Available", plate: "" },
  { id: "A2", status: "Occupied", plate: "ABC-123" },
  { id: "A3", status: "Available", plate: "" },
  { id: "A4", status: "Available", plate: "" }
];

let parkingSlots = JSON.parse(localStorage.getItem("parkingSlots")) || defaultSlots;
let parkingHistory = JSON.parse(localStorage.getItem("parkingHistory")) || [];

function saveData() {
  localStorage.setItem("parkingSlots", JSON.stringify(parkingSlots));
  localStorage.setItem("parkingHistory", JSON.stringify(parkingHistory));
}

// 1. Update Homepage Stats (index.html)
function renderHomeStats() {
  const homeStats = document.getElementById("home-stats");
  if (!homeStats) return;

  const openCount = parkingSlots.filter(slot => slot.status === "Available").length;
  homeStats.textContent = `Live Status: ${openCount} of ${parkingSlots.length} parking slots currently available.`;
}

// 2. Render Dashboard Grid & Dropdown (app.html)
function renderSlots() {
  const grid = document.getElementById("parking-grid");
  const statusMsg = document.getElementById("status-message");
  if (!grid) return;

  const openCount = parkingSlots.filter(slot => slot.status === "Available").length;
  statusMsg.textContent = openCount === 0
    ? "Parking lot is full (0 slots available)"
    : `${openCount} of ${parkingSlots.length} slots available`;

  grid.innerHTML = parkingSlots.map(slot => `
    <div class="slot-card ${slot.status.toLowerCase()}">
      <h2>Slot ${slot.id}</h2>
      <p>Status: ${slot.status}</p>
      ${slot.plate ? `<p>Plate: ${slot.plate}</p>` : ""}
      ${slot.status === "Occupied" ? `<button type="button" class="checkout-btn" onclick="checkOutVehicle('${slot.id}')">Check Out</button>` : ""}
    </div>
  `).join("");

  const slotSelect = document.getElementById("slot-select");
  if (slotSelect) {
    const openSlots = parkingSlots.filter(slot => slot.status === "Available");
    slotSelect.innerHTML = openSlots.length
      ? openSlots.map(s => `<option value="${s.id}">Slot ${s.id}</option>`).join("")
      : `<option value="">No slots available</option>`;
  }
}

// 3. Handle Vehicle Check-In (app.html)
const checkinForm = document.getElementById("checkin-form");
if (checkinForm) {
  checkinForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const slotId = document.getElementById("slot-select").value;
    const plateInput = document.getElementById("plate-input");
    const errorMsg = document.getElementById("form-error");
    const plate = plateInput.value.trim().toUpperCase();

    if (!plate) {
      errorMsg.textContent = "Please enter a plate number";
      return;
    }

    const slot = parkingSlots.find(s => s.id === slotId);
    if (slot) {
      slot.status = "Occupied";
      slot.plate = plate;
      errorMsg.textContent = "";
      plateInput.value = "";
      saveData();
      renderSlots();
    }
  });
}

// 4. Handle Vehicle Check-Out (app.html -> logs to history.html)
function checkOutVehicle(slotId) {
  const slot = parkingSlots.find(s => s.id === slotId);
  if (!slot || slot.status !== "Occupied") return;

  const confirmed = confirm(`Check out vehicle ${slot.plate} from Slot ${slot.id}?`);
  if (!confirmed) return;

  parkingHistory.unshift({
    slotId: slot.id,
    plate: slot.plate,
    checkoutTime: new Date().toLocaleString()
  });

  slot.status = "Available";
  slot.plate = "";
  saveData();
  renderSlots();
}

// 5. Render History Log (history.html)
function renderHistory() {
  const container = document.getElementById("history-container");
  if (!container) return;

  if (parkingHistory.length === 0) {
    container.innerHTML = `<p class="info-card">No checked-out vehicles logged yet.</p>`;
    return;
  }

  container.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Slot</th>
          <th>Plate Number</th>
          <th>Check-Out Time</th>
        </tr>
      </thead>
      <tbody>
        ${parkingHistory.map(item => `
          <tr>
            <td>Slot ${item.slotId}</td>
            <td>${item.plate}</td>
            <td>${item.checkoutTime}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

// 6. Clear History Logs (history.html)
const clearHistoryBtn = document.getElementById("clear-history-btn");
if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener("click", function () {
    if (parkingHistory.length === 0) return;
    if (confirm("Clear all parking history logs for today?")) {
      parkingHistory = [];
      saveData();
      renderHistory();
    }
  });
}

// Run the matching page renderer when any page loads
renderHomeStats();
renderSlots();
renderHistory();