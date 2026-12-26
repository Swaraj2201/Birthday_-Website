/* =====================================
   BIRTHDAY WEBSITE JAVASCRIPT
===================================== */


console.log("Birthday website loaded successfully ❤️");


/* =====================================
   FLOATING HEARTS
===================================== */

function createFloatingHeart() {

    const heart =
        document.createElement("div");

    heart.className =
        "floating-heart";

    const emojis = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💓",
        "✨",
        "⭐"
    ];

    heart.innerHTML =
        emojis[
            Math.floor(
                Math.random() *
                emojis.length
            )
        ];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        15 + Math.random() * 25 + "px";

    heart.style.animationDuration =
        5 + Math.random() * 6 + "s";

    document.body.appendChild(heart);


    setTimeout(function () {

        heart.remove();

    }, 12000);

}


setInterval(
    createFloatingHeart,
    700
);


/* =====================================
   TYPING EFFECT
===================================== */

const typingMessages = [

    "A little surprise made with lots of love 💕",

    "Because you deserve something special ✨",

    "Today is all about YOU! 🎂",

    "Let's make another beautiful memory 💖"

];


let typingIndex = 0;

let characterIndex = 0;

let deleting = false;


function typingEffect() {

    const element =
        document.getElementById(
            "typingText"
        );

    if (!element) {
        return;
    }


    const current =
        typingMessages[typingIndex];


    if (!deleting) {

        element.textContent =
            current.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (
            characterIndex ===
            current.length
        ) {

            deleting = true;

            setTimeout(
                typingEffect,
                1800
            );

            return;

        }

    } else {

        element.textContent =
            current.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            deleting = false;

            typingIndex++;

            if (
                typingIndex >=
                typingMessages.length
            ) {

                typingIndex = 0;

            }

        }

    }


    setTimeout(
        typingEffect,
        deleting ? 40 : 80
    );

}


typingEffect();


/* =====================================
   CELEBRATION
===================================== */

function celebrate() {

    console.log(
        "Celebration started 🎉"
    );


    createConfetti();

    createCelebrationHearts();


    document.body.classList.add(
        "celebrating"
    );


    setTimeout(function () {

        document.body.classList.remove(
            "celebrating"
        );

    }, 600);

}


/* =====================================
   CONFETTI
===================================== */

function createConfetti() {

    const colors = [

        "#ff4d94",
        "#ffcc00",
        "#8e44ad",
        "#3498db",
        "#2ecc71",
        "#ff6b6b",
        "#00cec9",
        "#fd79a8"

    ];


    for (
        let i = 0;
        i < 180;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "confetti";


        piece.style.left =
            Math.random() *
            window.innerWidth +
            "px";


        piece.style.backgroundColor =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        piece.style.animationDuration =
            2 +
            Math.random() * 3 +
            "s";


        piece.style.animationDelay =
            Math.random() *
            .5 +
            "s";


        document.body.appendChild(
            piece
        );


        setTimeout(function () {

            piece.remove();

        }, 6000);

    }

}


/* =====================================
   CELEBRATION HEARTS
===================================== */

function createCelebrationHearts() {

    for (
        let i = 0;
        i < 30;
        i++
    ) {

        setTimeout(function () {

            const heart =
                document.createElement(
                    "div"
                );


            heart.className =
                "floating-heart";


            heart.innerHTML =
                "💖";


            heart.style.left =
                Math.random() *
                100 +
                "vw";


            heart.style.fontSize =
                20 +
                Math.random() *
                30 +
                "px";


            heart.style.animationDuration =
                3 +
                Math.random() *
                2 +
                "s";


            document.body.appendChild(
                heart
            );


            setTimeout(function () {

                heart.remove();

            }, 5000);


        }, i * 80);

    }

}


/* =====================================
   FIREWORKS
===================================== */

function fireworks() {

    console.log(
        "Fireworks started 🎆"
    );


    for (
        let i = 0;
        i < 12;
        i++
    ) {

        setTimeout(function () {

            createFirework();

        }, i * 350);

    }

}


/* =====================================
   CREATE FIREWORK
===================================== */

function createFirework() {

    const x =
        10 +
        Math.random() *
        80;


    const y =
        10 +
        Math.random() *
        50;


    const colors = [

        "#ff0055",
        "#ffcc00",
        "#00e5ff",
        "#7c4dff",
        "#00ff88",
        "#ff6600",
        "#ffffff"

    ];


    const color =
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ];


    for (
        let i = 0;
        i < 50;
        i++
    ) {

        const particle =
            document.createElement(
                "div"
            );


        particle.className =
            "firework";


        particle.style.left =
            x + "vw";


        particle.style.top =
            y + "vh";


        particle.style.backgroundColor =
            color;


        const angle =
            (
                Math.PI * 2 * i
            ) / 50;


        const distance =
            60 +
            Math.random() *
            150;


        particle.style.setProperty(
            "--x",
            Math.cos(angle) *
            distance +
            "px"
        );


        particle.style.setProperty(
            "--y",
            Math.sin(angle) *
            distance +
            "px"
        );


        document.body.appendChild(
            particle
        );


        setTimeout(function () {

            particle.remove();

        }, 1600);

    }

}


/* =====================================
   OPEN GIFT
===================================== */

function openGift() {

    console.log(
        "Gift opened 🎁"
    );


    const gift =
        document.getElementById(
            "gift"
        );


    const message =
        document.getElementById(
            "finalMessage"
        );


    const text =
        document.getElementById(
            "giftText"
        );


    if (gift) {

        gift.classList.add(
            "open"
        );

    }


    if (message) {

        message.classList.add(
            "show"
        );

    }


    if (text) {

        text.textContent =
            "🎉 SURPRISE!!! 🎉";

    }


    celebrate();


    setTimeout(
        fireworks,
        700
    );

}


/* =====================================
   OPEN LETTER
===================================== */

function openLetter() {

    const envelope =
        document.getElementById(
            "envelope"
        );


    const letter =
        document.getElementById(
            "letterCard"
        );


    if (envelope) {

        envelope.style.transform =
            "scale(0.8) rotate(8deg)";

        envelope.style.opacity =
            "0";


        setTimeout(function () {

            envelope.style.display =
                "none";

        }, 500);

    }


    if (letter) {

        setTimeout(function () {

            letter.classList.add(
                "show"
            );

        }, 500);

    }

}


/* =====================================
   MUSIC
===================================== */

function startMusic() {

    const music =
        document.getElementById(
            "birthdayMusic"
        );


    if (!music) {

        alert(
            "Add your music file as music.mp3"
        );

        return;

    }


    if (
        music.paused
    ) {

        music.play().catch(
            function () {

                alert(
                    "Please click the page once and try again."
                );

            }
        );

    } else {

        music.pause();

    }

}


/* =====================================
   DARK MODE
===================================== */

function toggleTheme() {

    document.body.classList.toggle(
        "dark"
    );


    const button =
        document.querySelector(
            ".theme-btn"
        );


    if (button) {

        if (
            document.body.classList.contains(
                "dark"
            )
        ) {

            button.textContent =
                "☀️";

        } else {

            button.textContent =
                "🌙";

        }

    }

}


/* =====================================
   COUNTDOWN
===================================== */

/*
   CHANGE THIS DATE TO THE
   BIRTHDAY DATE YOU WANT
*/

const birthdayDate =
    new Date(
        "August 15, 2026 00:00:00"
    ).getTime();


function updateCountdown() {

    const days =
        document.getElementById(
            "days"
        );

    const hours =
        document.getElementById(
            "hours"
        );

    const minutes =
        document.getElementById(
            "minutes"
        );

    const seconds =
        document.getElementById(
            "seconds"
        );


    if (
        !days ||
        !hours ||
        !minutes ||
        !seconds
    ) {

        return;

    }


    const now =
        new Date().getTime();


    const difference =
        birthdayDate -
        now;


    if (
        difference <= 0
    ) {

        days.textContent =
            "00";

        hours.textContent =
            "00";

        minutes.textContent =
            "00";

        seconds.textContent =
            "00";

        return;

    }


    const d =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const h =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60 * 24)
            ) /
            (1000 * 60 * 60)
        );


    const m =
        Math.floor(
            (
                difference %
                (1000 * 60 * 60)
            ) /
            (1000 * 60)
        );


    const s =
        Math.floor(
            (
                difference %
                (1000 * 60)
            ) /
            1000
        );


    days.textContent =
        String(d).padStart(2, "0");


    hours.textContent =
        String(h).padStart(2, "0");


    minutes.textContent =
        String(m).padStart(2, "0");


    seconds.textContent =
        String(s).padStart(2, "0");

}


updateCountdown();


setInterval(
    updateCountdown,
    1000
);