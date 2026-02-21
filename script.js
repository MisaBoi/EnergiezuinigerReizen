// Live clock in navbar
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();
    const time = now.toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
    clock.textContent = time;
}
setInterval(updateClock, 1000);
updateClock();

// Fade-in effect for blocks
window.addEventListener("load", () => {
    const blocks = document.querySelectorAll(".block, .content-block");
    blocks.forEach((block, index) => {
        setTimeout(() => {
            block.classList.add("visible");
        }, index * 200);
    });
});

// Modal elements
const blocks = document.querySelectorAll('.block');
const overlay = document.getElementById('overlay');
const modalBlock = document.getElementById('modalBlock');
const clock = document.getElementById('clock');

let clockInterval;
let factInterval;
let colorInterval;

// Close modal function
function closeModal() {
    overlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    clearInterval(clockInterval);
    clearInterval(factInterval);
    clearInterval(colorInterval);
}

// Open block modal
blocks.forEach(block => {
    block.addEventListener('click', () => {
        modalBlock.classList.remove('fullscreen');
        modalBlock.innerHTML = '<span class="close-btn">&times;</span>' + block.innerHTML;
        overlay.classList.add('active');
        document.body.classList.add('modal-open');

        const newCloseBtn = modalBlock.querySelector('.close-btn');
        newCloseBtn.addEventListener('click', closeModal);
    });
});

// Facts to show under the clock
const facts = [
    "Treinen zijn 5 keer efficiënter dan auto’s.",
    "Elektrische treinen verminderen CO₂-uitstoot.",
    "Treinen vervoeren snel in steden.",
    "Moderne treinen gebruiken regeneratief remmen.",
    "Spoorvervoer vermindert verkeersdruk."
];
let factIndex = 0;

// Open small clock modal
clock.addEventListener('click', () => {
    modalBlock.classList.remove('fullscreen');
    modalBlock.innerHTML = `
        <span class="close-btn">&times;</span>
        <p class="modal-clock">${clock.textContent}</p>
        <p class="modal-fact">${facts[factIndex]}</p>
    `;

    overlay.classList.add('active');
    document.body.classList.add('modal-open');

    const newCloseBtn = modalBlock.querySelector('.close-btn');
    newCloseBtn.addEventListener('click', closeModal);

    const modalClock = modalBlock.querySelector('.modal-clock');
    const modalFact = modalBlock.querySelector('.modal-fact');

    // Live clock update
    clockInterval = setInterval(() => {
        const now = new Date();
        modalClock.textContent = now.toLocaleTimeString("nl-NL", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }, 1000);

    // Facts rotate every 10 seconds
    factInterval = setInterval(() => {
        factIndex = (factIndex + 1) % facts.length;
        modalFact.textContent = facts[factIndex];
    }, 10000);

    // Clock text color alternate every 30 seconds
    let color = "var(--blue)";
    colorInterval = setInterval(() => {
        color = color === "var(--blue)" ? "var(--yellow)" : "var(--blue)";
        modalClock.style.color = color;
    }, 30000);
});

// Click outside modal closes it
overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
});