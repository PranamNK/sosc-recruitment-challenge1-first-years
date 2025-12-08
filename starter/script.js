document.getElementById("info-btn").addEventListener("click", () => {
    
    alert("JS effect working!");
});


document.getElementById("info-btn").addEventListener("click", () => {
    document.body.style.backgroundColor = "#" + Math.floor(Math.random()*16777215).toString(16);
});

document.getElementById("name").addEventListener("click", () => {
    document.getElementById("name").classList.toggle("float");
});

document.getElementById("name").addEventListener("dblclick", () => {
    document.getElementById("name").style.color = "#" + Math.floor(Math.random()*16777215).toString(16);
});

document.getElementById("info-btn").addEventListener("mousedown", () => {
    document.getElementById("info-btn").style.background = "#20bf6b";
});

document.getElementById("info-btn").addEventListener("mouseup", () => {
    document.getElementById("info-btn").style.background = "#4b7bec";
});