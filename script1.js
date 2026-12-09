const STORAGE_KEY = "lifelink_demo_donors";
const form = document.getElementById("donorForm");
const results = document.getElementById("donorResults");
const count = document.getElementById("donorCount");

function getDonors() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}
function saveDonors(donors) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(donors));
}
function renderDonors(list = getDonors()) {
  count.textContent = getDonors().length;
  results.innerHTML = "";
  if (!list.length) {
    results.innerHTML = '<p class="empty">No demo donors found. Register a sample donor above to see how it works.</p>';
    return;
  }
  list.forEach(donor => {
    const card = document.createElement("article");
    card.className = "donor-card";
    const badge = document.createElement("span");
    badge.className = "blood-badge";
    badge.textContent = donor.bloodGroup;
    const name = document.createElement("h3");
    name.textContent = donor.name;
    const city = document.createElement("p");
    city.textContent = "⌖ " + donor.city;
    const note = document.createElement("p");
    note.textContent = "Demo profile — contact details are not verified.";
    card.append(badge, name, city, note);
    results.appendChild(card);
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const donor = {
    name: document.getElementById("name").value.trim(),
    bloodGroup: document.getElementById("bloodGroup").value,
    city: document.getElementById("city").value.trim(),
    contact: document.getElementById("contact").value.trim()
  };
  if (!donor.name || !donor.bloodGroup || !donor.city) return;
  const donors = getDonors();
  donors.push(donor);
  saveDonors(donors);
  form.reset();
  document.getElementById("formMessage").textContent = "Demo donor registered successfully!";
  renderDonors();
});
document.getElementById("searchBtn").addEventListener("click", () => {
  const group = document.getElementById("filterBlood").value;
  const city = document.getElementById("filterCity").value.trim().toLowerCase();
  const filtered = getDonors().filter(d =>
    (!group || d.bloodGroup === group) && (!city || d.city.toLowerCase().includes(city))
  );
  renderDonors(filtered);
});
document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("filterBlood").value = "";
  document.getElementById("filterCity").value = "";
  renderDonors();
});
renderDonors();
