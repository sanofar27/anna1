
/* Opening animation */

function openWebsite() {

    const opening = document.getElementById("opening");

    const mainPage = document.getElementById("mainPage");

    opening.style.display = "none";

    mainPage.style.display = "block";

    window.scrollTo(0, 0);

    // Start typing heading

    typeHeading("For Someone Special ♡");

    // Show paragraph

    setTimeout(function() {

        document.getElementById("message")
                .classList.add("show");

    }, 1500);

}


/* Typing effect */

function typeHeading(text) {

    let index = 0;

    const heading = document.getElementById("heading");

    heading.textContent = "";

    function type() {

        if (index < text.length) {

            heading.textContent += text[index];

            index++;

            setTimeout(type, 80);

        }

    }

    type();

}


/* Hidden message */

function showMessage() {

    const message = document.getElementById("hiddenMessage");

    if (message.style.display === "block") {

        message.style.display = "none";

    } else {

        message.style.display = "block";

    }

}


/* Floating hearts on click */

document.addEventListener("click", function(event) {

    // Don't create hearts when clicking audio controls

    if (event.target.closest("audio")) {
        return;
    }

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent = "♡";

    heart.style.left = event.clientX + "px";

    heart.style.top = event.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(function() {

        heart.remove();

    }, 2000);

});


/* Background music */

function toggleMusic() {

    const music = document.getElementById("backgroundMusic");

    const button = document.querySelector(".music-btn");

    if (music.paused) {

        music.play()
            .then(function() {

                button.textContent = "♫ Pause Music";

            })
            .catch(function(error) {

                console.log("Music playback error:", error);

            });

    } else {

        music.pause();

        button.textContent = "♫ Play Music";

    }

}
