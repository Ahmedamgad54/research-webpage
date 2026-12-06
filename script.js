const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeBtn = document.getElementById("themeBtn");
const toggleSectionBtn = document.getElementById("toggleSectionBtn");
const referencesSection = document.getElementById("referencesSection");

welcomeBtn.addEventListener("click", function () {
    welcomeMessage.textContent = "Welcome to my research webpage! Enjoy reading.";
});

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Toggle Light Mode";
    } else {
        themeBtn.textContent = "Toggle Dark Mode";
    }
});

toggleSectionBtn.addEventListener("click", function () {
    if (referencesSection.style.display === "none") {
        referencesSection.style.display = "block";
    } else {
        referencesSection.style.display = "none";
    }
});