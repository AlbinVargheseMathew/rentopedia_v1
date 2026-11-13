document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".image-slider .slide");
    const dots = document.querySelectorAll(".dot");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    let currentIndex = 0;
    let slideInterval;

    function showSlide(index) {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function prevSlide() {
        showSlide(currentIndex - 1);
    }

    // Next button
    nextBtn.addEventListener("click", function () {
        nextSlide();
        resetTimer();
    });

    // Previous button
    prevBtn.addEventListener("click", function () {
        prevSlide();
        resetTimer();
    });

    // Dots click
    dots.forEach(dot => {
        dot.addEventListener("click", function () {
            const index = Number(this.dataset.index);
            showSlide(index);
            resetTimer();
        });
    });

    // Automatic slider
    function startTimer() {
        slideInterval = setInterval(nextSlide, 3000);
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    startTimer();

});