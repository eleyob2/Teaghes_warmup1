let sceneNumber = 0;
const image = document.getElementById("image");
const caption = document.getElementById("caption");
const nextButton = document.getElementById("nextPage");
const prevButton = document.getElementById("prevPage");
const endMessage = document.getElementById("endMessage");

function renderScene() {
    image.classList.remove("hidden");
    caption.classList.remove("hidden");
    endMessage.classList.add("hidden");

    if (sceneNumber === 0) {
        image.src = "images/intro.jpg";
        caption.textContent = "Let's Play! You receive a mysterious text message from an unknown number: 'The forest is calling. Will you answer?'";
    } else if (sceneNumber === 1) {
        image.src = "images/forest1.jpg";
        caption.textContent = "You arrive at the forest edge just as dusk settles. Your phone glitches with a strange message: 'Find the source.' The path ahead hums with quiet static.";
    } else if (sceneNumber === 2) {
        image.src = "images/forest2.jpg";
        caption.textContent = "As you walk deeper, the air buzzes like distant electricity. The trees seem to pulse... or maybe it's your imagination. Your phone chimes again: 'You are close.'";
    } else if (sceneNumber === 3) {
        image.src = "images/forest3.jpg";
        caption.textContent = "You step into a clearing where the forest is unnaturally still. A soft vibration rises from the ground beneath your feet. Whatever's causing the distortion is here.";
    } else if (sceneNumber === 4) {
        image.classList.add("hidden");
        caption.classList.add("hidden");
        endMessage.textContent = "You find a strange device emitting the static. As you approach, it suddenly powers down, and the forest returns to normal. The mystery is solved... for now.";
        endMessage.classList.remove("hidden");
    }

    prevButton.disabled = sceneNumber === 0;
    nextButton.disabled = sceneNumber === 4;
}

function advanceScene() {
    if (sceneNumber < 4) {
        sceneNumber++;
        renderScene();
    }
}

function goBack() {
    if (sceneNumber > 0) {
        sceneNumber--;
        renderScene();
    }
}

nextButton.addEventListener("click", advanceScene);
prevButton.addEventListener("click", goBack);

// initial render
renderScene();
