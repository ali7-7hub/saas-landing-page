// Pricing Monthly/Annual Switcher
const toggleBtn = document.getElementById('pricing-toggle-btn');
const monthlyLabel = document.getElementById('monthly-label');
const annualLabel = document.getElementById('annual-label');
const amounts = document.querySelectorAll('.amount');

if (toggleBtn) {
    toggleBtn.addEventListener('change', function() {
        const isAnnual = this.checked;

        // Toggle active style on labels
        if (isAnnual) {
            monthlyLabel.classList.remove('active');
            annualLabel.classList.add('active');
        } else {
            annualLabel.classList.remove('active');
            monthlyLabel.classList.add('active');
        }

        // Update price values dynamically
        amounts.forEach(amount => {
            const monthlyPrice = amount.getAttribute('data-monthly');
            const annualPrice = amount.getAttribute('data-annual');
            amount.textContent = isAnnual ? annualPrice : monthlyPrice;
        });
    });
}
// Advanced Live Typing Effect for AI SaaS
const textArray = ["AI-powered automation.", "smart workflows.", "real-time analytics.", "zero friction."];
let textIndex = 0;
let charIndex = 0;
const typeTarget = document.getElementById("typewriter");

function type() {
    if (charIndex < textArray[textIndex].length) {
        typeTarget.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 80); // Typing speed
    } else {
        setTimeout(erase, 2500); // Wait time before deleting
    }
}

function erase() {
    if (charIndex > 0) {
        typeTarget.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 40); // Erasing speed
    } else {
        textIndex++;
        if (textIndex >= textArray.length) textIndex = 0;
        setTimeout(type, 500); // Wait before typing next word
    }
}

// Start animation when page loads
document.addEventListener("DOMContentLoaded", () => {
    if(typeTarget) setTimeout(type, 1000);
});