// ==========================================
// TECH HUB - SCRIPT
// ==========================================

const welcomeScreen = document.getElementById("welcomeScreen");
const formScreen = document.getElementById("formScreen");
const boomScreen = document.getElementById("boomScreen");
const logoScreen = document.getElementById("logoScreen");
const thankScreen = document.getElementById("thankScreen");

const nameInput = document.getElementById("nameInput");
const groupInput = document.getElementById("groupInput");
const enterBtn = document.getElementById("enterBtn");

const countText = document.getElementById("countText");

const welcomeName = document.getElementById("welcomeName");
const groupText = document.getElementById("groupText");


// ==========================================
// WELCOME SCREEN
// Automatically moves after 3 seconds
// ==========================================

setTimeout(() => {

    welcomeScreen.classList.remove("active");

    setTimeout(() => {

        formScreen.classList.add("active");

        setTimeout(() => {
            nameInput.focus();
        }, 400);

    }, 700);

}, 3000);


// ==========================================
// ENTER BUTTON
// ==========================================

enterBtn.addEventListener("click", startExperience);


// ==========================================
// ENTER KEY
// ==========================================

document.addEventListener("keydown", function(event) {

    if (
        event.key === "Enter" &&
        formScreen.classList.contains("active")
    ) {
        startExperience();
    }

});


// ==========================================
// START
// ==========================================

function startExperience() {

    const name = nameInput.value.trim();
    const group = groupInput.value.trim();


    // Name required

    if (name === "") {

        nameInput.focus();

        nameInput.style.borderColor = "#e05252";

        setTimeout(() => {
            nameInput.style.borderColor = "";
        }, 1000);

        return;
    }


    // Group required

    if (group === "") {

        groupInput.focus();

        groupInput.style.borderColor = "#e05252";

        setTimeout(() => {
            groupInput.style.borderColor = "";
        }, 1000);

        return;
    }


    // Save details

    welcomeName.textContent =
        "Welcome, " + name;

    groupText.textContent =
        "GROUP • " + group;


    // Move to BOOM screen

    formScreen.classList.remove("active");

    setTimeout(() => {

        boomScreen.classList.add("active");

        startCountdown();

    }, 700);

}


// ==========================================
// COUNTDOWN
// ==========================================

function startCountdown() {

    const numbers = [
        "3",
        "2",
        "1",
        "💥"
    ];

    let index = 0;


    function nextNumber() {

        if (index >= numbers.length) {

            setTimeout(() => {

                showLogo();

            }, 500);

            return;
        }


        countText.textContent =
            numbers[index];


        // Restart animation

        countText.style.animation = "none";

        void countText.offsetWidth;

        countText.style.animation =
            "countAnimation 0.8s ease";


        index++;


        setTimeout(
            nextNumber,
            850
        );

    }


    nextNumber();

}


// ==========================================
// SHOW LOGO
// ==========================================

function showLogo() {

    boomScreen.classList.remove("active");

    setTimeout(() => {

        logoScreen.classList.add("active");

    }, 700);


    // Logo screen stays for 5 seconds

    setTimeout(() => {

        showThankYou();

    }, 6200);

}


// ==========================================
// THANK YOU
// ==========================================

function showThankYou() {

    logoScreen.classList.remove("active");

    setTimeout(() => {

        thankScreen.classList.add("active");

    }, 700);

}
