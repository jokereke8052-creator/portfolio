document.getElementById("contactForm")
.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    if (name === "" ||
        email === "" ||
        phone === "" ||
        message === "") {
        alert("All fields are required.");
        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Invalid email address.");
        return;
    }

    if (!/^\d+$/.test(phone)) {
        alert("Phone number must contain only digits.");
        return;
    }

    alert("Form submitted successfully!");
});