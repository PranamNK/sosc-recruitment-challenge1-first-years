
// Fixing the hidden bug: the correct ID is "info-btn"
const infoBtn = document.getElementById("info-btn");
const nameEl = document.getElementById("name");

// Only run if both elements exist
if (infoBtn && nameEl) {

    // Button click adds/removes a fun alternate animation
    infoBtn.addEventListener("click", () => {
        nameEl.classList.toggle("alt");
        console.log("Name style toggled!");
    });

} else {
    console.warn("Could not find button or name element. Check IDs.");
}
