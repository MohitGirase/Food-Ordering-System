const hamburger = document.getElementById('hamburger-menu');
const leftPanel = document.getElementById('left-panel');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    leftPanel.classList.toggle('active');
    overlay.classList.toggle('active');
}

hamburger.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

function secondScreen() {
    document.getElementById("main-flex-container").style.display = "none";
}