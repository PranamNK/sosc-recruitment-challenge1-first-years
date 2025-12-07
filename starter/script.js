
const button = document.getElementById("info-btn");
button.addEventListener("click", () => {
  const originalBg = document.body.style.backgroundColor || "black";
  
  const flashAndShake = () => {  
    document.body.style.backgroundColor = "white";

    document.body.style.transition = "transform 0.05s";
    let i = 0;
    const shakeInterval = setInterval(() => {
      const offset = i % 2 === 0 ? 10 : -10;
      document.body.style.transform = `translateX(${offset}px)`;
      i++;
      if (i > 5) {
        clearInterval(shakeInterval);
        document.body.style.transform = "translateX(0)";
      }
    }, 50);

    
    setTimeout(() => {
      document.body.style.backgroundColor = originalBg;
    }, 100);
  };

 
  const flashes = Math.floor(Math.random() * 4) + 2; 
  for (let j = 0; j < flashes; j++) {
    setTimeout(flashAndShake, j * (Math.random() * 300 + 100)); 
  
  }
  setTimeout(() => {
  alert("JS effect working!");
}, 3000);

});
