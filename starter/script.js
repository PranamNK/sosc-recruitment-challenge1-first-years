document.getElementById("info-btn").addEventListener("click", () => {
    alert("JS effect working!");
});


document.querySelector("h1").addEventListener("mouseover", () => {
    document.querySelector("h1").style.transform = "scale(1.2)";
});

document.querySelector("h1").addEventListener("mouseout", () => {
    document.querySelector("h1").style.transform = "scale(1)";
});
