// Image Carousel
const images = [
    "https://picsum.photos/id/1015/600/350",
    "https://picsum.photos/id/1016/600/350",
    "https://picsum.photos/id/1018/600/350",
    "https://picsum.photos/id/1025/600/350"
];

let currentIndex = 0;
const carouselImg = document.getElementById("carousel-img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    carouselImg.src = images[currentIndex];
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    carouselImg.src = images[currentIndex];
});

// Fetch API - Random Joke Generator
const jokeBtn = document.getElementById("jokeBtn");
const jokeText = document.getElementById("joke");

jokeBtn.addEventListener("click", async () => {
    jokeText.innerText = "Loading...";
    try {
        const response = await fetch("https://icanhazdadjoke.com/", {
            headers: { Accept: "application/json" }
        });
        const data = await response.json();
        jokeText.innerText = data.joke;
    } catch (error) {
        jokeText.innerText = "Oops! Something went wrong.";
    }
});