
// Wait for the webpage to load
document.addEventListener("DOMContentLoaded", function () {

    // Select all navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    // Close mobile navigation after clicking a link
    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {
            console.log("Navigating to: " + link.textContent);
        });

    });

    // Display a welcome message in the browser console
    console.log("Welcome to Caleb & Sons Painting Services!");

});

