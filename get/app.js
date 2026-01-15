// Access HTML elements
const loadUserBtn = document.getElementById("btnLoad");
const statusDiv = document.getElementById("status");
const resultDiv = document.getElementById("result");
const clearBtn = document.getElementById("btnClear");

loadUserBtn.addEventListener("click", async () => {
  // 1) UI state: show loading + disable button
  statusDiv.textContent = "Loading...";
  loadUserBtn.disabled = true;

  // 2) Hide previous result
  resultDiv.classList.add("hidden");
  resultDiv.innerHTML = "";

  try {
    // 3) Fetch random user data
    const res = await fetch("https://randomuser.me/api/");

    // 4) Check res.ok
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    // 5) Parse JSON
    const data = await res.json();
    const user = data.results[0];

    // 6) Render name + email + avatar
    resultDiv.innerHTML = `
      <h2 class="text-xl font-semibold">${user.name.first} ${user.name.last}</h2>
      <p class="text-gray-600 mb-2">Email: ${user.email}</p>
      <img src="${user.picture.large}" alt="User Avatar" class="rounded-full w-24 h-24 mt-2 shadow-sm border-2 border-gray-200">
    `;

    // 7) Show result area
    resultDiv.classList.remove("hidden");

    // 8) Status success
    statusDiv.textContent = "Loaded successfully.";
    statusDiv.className = "mt-4 text-green-600 text-sm h-6";

  } catch (err) {
    // 9) Status error
    statusDiv.textContent = `Error: ${err.message}`;
    statusDiv.className = "mt-4 text-red-600 text-sm h-6";
  } finally {
    // 10) Re-enable button
    loadUserBtn.disabled = false;
  }

  if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    statusDiv.textContent = "";
    statusDiv.className = "mt-4 text-white-600 text-sm h-6";

    resultDiv.innerHTML = "";
    
    resultDiv.classList.add("hidden");

    loadUserBtn.disabled = false;
  });
}
});