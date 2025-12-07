document.getElementById("info-btn").addEventListener("click", () => {
    alert("JS effect working!");
});


const button = document.getElementById("info-btn");

button.addEventListener("click", () => {
  const originalBg = document.body.style.backgroundColor || "black";

  // Function to do a single flash + shake
  const flashAndShake = () => {
    // Flash white
    document.body.style.backgroundColor = "white";

    // Shake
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

    // Reset background quickly
    setTimeout(() => {
      document.body.style.backgroundColor = originalBg;
    }, 100);
  };

  // Randomly flash 2-5 times for a storm effect
  const flashes = Math.floor(Math.random() * 4) + 2; // 2-5 flashes
  for (let j = 0; j < flashes; j++) {
    setTimeout(flashAndShake, j * (Math.random() * 300 + 100)); 
    // random interval between flashes: 100ms to 400ms
  }
});
