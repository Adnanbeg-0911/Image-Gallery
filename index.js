// Select all images
const cards = document.querySelectorAll(".card img");

// Create Lightbox elements
const lightbox = document.createElement("div");
lightbox.id = "lightbox";
document.body.appendChild(lightbox);

lightbox.innerHTML = `
    <span class="closeBtn">&times;</span>
    <img class="lightbox-img">
    <div class="controls">
        <button id="prev">⟨</button>
        <button id="next">⟩</button>
    </div>
`;

const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".closeBtn");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;

// Open Lightbox
cards.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.classList.add("active");
    });
});

function showImage() {
    lightboxImg.src = cards[currentIndex].src;
}

// Close Lightbox
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Next Image
nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % cards.length;
    showImage();
});

// Previous Image
prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    showImage();
});

// Close on outside click
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

// Close with ESC key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        lightbox.classList.remove("active");
    }
});
