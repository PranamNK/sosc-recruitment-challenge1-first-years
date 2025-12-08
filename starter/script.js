document.getElementById("info-btn").addEventListener("click", () => {
    alert("JS effect working!");
});
// I fixed the ID because it was wrong in the starter files.
// The button is actually called "info-btn" not "info-bnt".
// Just making sure the button exists first
if (button) {

    // When the button is clicked
    button.addEventListener("click", function () {

        // Simple pop-up so I can show the JS works
        alert("JS effect working!");

        // A small click animation (just for a nicer look)
        button.style.transform = "scale(1.1)";

        // Put the button back to normal after a short delay
        setTimeout(function () {
            button.style.transform = "scale(1)";
        }, 150);
    });
}
