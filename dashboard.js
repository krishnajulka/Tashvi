const giftContainer = document.getElementById("giftContainer");

giftContainer.innerHTML = "";

for (let i = 1; i <= 24; i++) {

    const card = document.createElement("div");
    card.className = "gift-card";

    if (i <= 5 ) {
let page = "";

if (i === 1) page = "gift.html";
if (i === 2) page = "gift2.html";
if (i === 3) page = "gift3.html";
if (i === 4) page = "gift4.html";
if (i === 5) page = "gift5.html";
    card.innerHTML = `
        <div class="gift-icon">🎁</div>

        <h2>Surprise #${i}</h2>

        <p class="status">
            Ready to Open ❤️
        </p>

        <p class="message">
            This surprise has been waiting just for you.
        </p>

        <a href="${page}" class="open-btn">
            ✨ Open My Surprise ✨
        </a>
    `;

} else {

        card.innerHTML = `
            <div class="gift-icon">🔒</div>

            <h2>Another Surprise is Waiting...</h2>

            <p class="status">
                Unlocks in
            </p>

            <p class="countdown">
                ${i - 1}:00:00
            </p>
        `;

    }

    giftContainer.appendChild(card);

}