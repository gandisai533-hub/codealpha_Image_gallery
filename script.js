let currentIndex = 0;
const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

// Open Lightbox
function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = "flex";
    updateLightboxImage();
}

// Close Lightbox
function closeLightbox() {
    lightbox.style.display = "none";
}

// Change Image in Lightbox
function changeImage(direction) {
    currentIndex += direction;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    } else if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    updateLightboxImage();
}

// Update Lightbox Image
function updateLightboxImage() {
    lightboxImg.src = images[currentIndex].src;
}

// Close lightbox when clicking outside the image
lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});