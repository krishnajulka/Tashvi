const stars = document.getElementById("stars");

for(let i = 0; i < 250; i++){

    const star = document.createElement("div");

    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 5 + "s";
    star.style.animationDuration = (1 + Math.random() * 4) + "s";

    stars.appendChild(star);

}const startBtn = document.getElementById("startBtn");
const landing = document.getElementById("landing");
const transition = document.getElementById("transition");

startBtn.addEventListener("click", () => {

    landing.classList.add("fade-out");

    setTimeout(() => {

        transition.style.visibility = "visible";
        transition.style.opacity = "1";

    }, 1500);

    setTimeout(() => {

        window.location.href = "dashboard.html";

    }, 2500);

});