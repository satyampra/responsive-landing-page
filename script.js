function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}


function showMessage(destination) {
    alert(
        "You selected " +
        destination +
        ". More details coming soon!"
    );
}


document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();
    });