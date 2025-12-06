// Button click counter
let clickCount = 0;
const nameElement = document.getElementById("name");
const infoBtn = document.getElementById("info-btn");

// Color palette for cycling
const colors = ['#ff5733', '#33ff57', '#3357ff', '#ff33f5', '#f5ff33', '#33fff5'];
let colorIndex = 0;

// Button click event - cycles through colors and shows click count
infoBtn.addEventListener("click", () => {
    clickCount++;
    colorIndex = (colorIndex + 1) % colors.length;
    nameElement.style.color = colors[colorIndex];
    
    // Add bounce animation
    nameElement.style.transform = 'scale(1.2)';
    setTimeout(() => {
        nameElement.style.transform = 'scale(1)';
    }, 300);
    
    infoBtn.textContent = `Clicked ${clickCount} time${clickCount !== 1 ? 's' : ''}!`;
});

// Hover effect - shuffle letters
const originalText = nameElement.textContent;
let isShuffling = false;

nameElement.addEventListener("mouseenter", () => {
    if (!isShuffling) {
        isShuffling = true;
        shuffleText(nameElement, originalText);
    }
});

// Shuffle text animation
function shuffleText(element, finalText) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let iterations = 0;
    const maxIterations = finalText.length;
    
    const interval = setInterval(() => {
        element.textContent = finalText
            .split('')
            .map((char, index) => {
                if (index < iterations) {
                    return finalText[index];
                }
                if (char === ' ') return ' ';
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
        
        iterations += 1/3;
        
        if (iterations >= maxIterations) {
            clearInterval(interval);
            element.textContent = finalText;
            isShuffling = false;
        }
    }, 50);
}

// Keyboard interaction - press 'r' to reset
document.addEventListener("keydown", (e) => {
    if (e.key === 'r' || e.key === 'R') {
        clickCount = 0;
        colorIndex = 0;
        nameElement.style.color = '#ff5733';
        infoBtn.textContent = 'Click Me';
        
        // Flash effect
        nameElement.style.opacity = '0.3';
        setTimeout(() => {
            nameElement.style.opacity = '1';
        }, 200);
    }
});

// Double-click for rainbow effect
nameElement.addEventListener("dblclick", () => {
    nameElement.style.animation = 'rainbow 2s ease-in-out';
    setTimeout(() => {
        nameElement.style.animation = '';
    }, 2000);
});

// Add smooth transitions
nameElement.style.transition = 'transform 0.3s ease, color 0.5s ease, opacity 0.2s ease';
