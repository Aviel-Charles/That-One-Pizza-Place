/* Random Speech Generator:
    Selects a random sentence whenever the title page loads.
    Could be something funny, a deep-cut reference maybe both.
*/

// List of possible sentences
const randomSentences = [
    "I really tried, okay?.",
    "Fresh ingredients..., Uhhhhh......",
    "When the moon hits your eye.",
    "It's on site.",
    "Currently rank #106.",
    "I like pizza.",
    "Slices - Gol-wait that's bad, actually.",
    "Five nights a week.",
    "Made with love....and probably too much cheese.",
    "If you don't like pizza..., damn.",
    "The secret ingredient is crime.",
    "The power of optimism."
];

// Select a random sentence
function randomSpeech() {

    let randomIndex = Math.floor(Math.random() * randomSentences.length);
   /* Math.random() generates a random decimal.
   Math.floor() converts the result into a whole number
   that corresponds to an index in the sentence array. */
    let speechElement = document.getElementById("randomSpeech");

    /* getElementById() locates the paragraph, while textContent
   displays the randomly selected sentence. */
    // Only display speech if the element exists.
    if (speechElement) {
        speechElement.textContent = randomSentences[randomIndex];
    }
}

randomSpeech();

// ==========================================

// BACKGROUND IMAGE SLIDESHOW

// Check whether the current page is the Pizza Form page.
if (document.body.id === "formPage") {

    // Store the images that will be displayed in the slideshow.
    const slides = [
        "images/freddy.jpg",
        "images/Pizza Dude.png",
        "images/hapizza.webp",
        "images/Pizza Fella.png"
    ];

    // Keep track of which image is currently being displayed.
    let currentSlide = 0;

    // Function to display a slideshow image using its array index.
    function showSlide(index) {

        // Use the modulo operator to loop through the images.
        currentSlide = (index + slides.length) % slides.length;

        // Change the background while keeping the white overlay.
        document.body.style.backgroundImage =
            `linear-gradient(rgba(255, 255, 255, 0.5),
            rgba(255, 255, 255, 0.5)),
            url("${slides[currentSlide]}")`;

        // Format the background image.
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundAttachment = "fixed";
    }

    // Display the first slideshow image when the page loads.
    showSlide(0);

    // Automatically advance to the next image every ten seconds.
    setInterval(function () {
        showSlide(currentSlide + 1);
    }, 10000);
}

// ==========================================

// HIGHLIGHT BOLD TEXT ON HOVER

// Find all elements that have the highlightBold class.
const boldTexts = document.querySelectorAll(".highlightBold");

// Use forEach to apply the same event handling to every matching element.
boldTexts.forEach(function (boldText) {

    // Change the text and background colours when the mouse enters.
    boldText.addEventListener("mouseenter", function () {
        boldText.style.color = "yellow";
        boldText.style.backgroundColor = "black";
    });

    // Restore the original styling when the mouse leaves.
    boldText.addEventListener("mouseleave", function () {
        boldText.style.color = "";
        boldText.style.backgroundColor = "";
    });

});


/* Pizza Selection Function
   Changes the displayed pizza image, name, and description
   depending on which button the customer presses.
*/

function selectPizza(type) {

    // Get the display elements
    let pizzaName = document.getElementById("pizzaName");
    let pizzaImage = document.getElementById("pizzaImage");
    let pizzaDescription = document.getElementById("pizzaDescription");

    // Change the displayed pizza
    if (type === "cheese") {

        pizzaName.textContent = "Cheese Pizza";
        pizzaImage.src = "images/Cheese.webp";
        pizzaImage.alt = "Cheese pizza";
        pizzaDescription.textContent =
            "The standard.";

    } else if (type === "pepperoni") {

        pizzaName.textContent = "Pepperoni Pizza";
        pizzaImage.src = "images/Pepperoni.png";
        pizzaImage.alt = "Pepperoni pizza";
        pizzaDescription.textContent =
            "The truer standard.";

    } else if (type === "hawaiian") {

        pizzaName.textContent = "Hawaiian Pizza";
        pizzaImage.src = "images/Hawaiian.jpg";
        pizzaImage.alt = "Hawaiian pizza";
        pizzaDescription.textContent =
            "Pizza with fruits.";

    }
}