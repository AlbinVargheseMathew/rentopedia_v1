
document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(
        ".image-slider .slide"
    );

    if (slides.length < 2) return;

    let currentIndex = 0;

    setInterval(function () {
        slides[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % slides.length;

        slides[currentIndex].classList.add("active");
    }, 3000);
});