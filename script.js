document.addEventListener("DOMContentLoaded", () => {

    const affirmationText = document.getElementById("affirmation");

    const getAffirmation = async () => {

        affirmationText.innerText = "Loading affirmation...";

        const response = await fetch("https://api.adviceslip.com/advice");

        const data = await response.json();

        setTimeout(() => {
            affirmationText.innerText = data.slip.advice;
        }, 1000);

    };

    getAffirmation();

});