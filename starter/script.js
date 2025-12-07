document.getElementById("info-btn").addEventListener("click", () => {
    alert("JS effect working!");
});


// When button is clicked → distort effect
document.getElementById("info-btn").addEventListener("click", () => {
    const name = document.getElementById("name");

    name.classList.add("distort");

    setTimeout(() => {
        name.classList.remove("distort");
    }, 300);
});
