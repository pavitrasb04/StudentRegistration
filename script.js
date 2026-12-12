const form = document.getElementById("studentForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value;
    const photo = document.getElementById("photo").files[0];

    if (name.length < 3) {
        message.style.color = "red";
        message.textContent = "Please enter a valid full name.";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        message.style.color = "red";
        message.textContent = "Enter a valid 10-digit phone number.";
        return;
    }

    if (photo && !photo.type.startsWith("image/")) {
        message.style.color = "red";
        message.textContent = "Please upload an image file.";
        return;
    }

    if (photo && photo.size > 2 * 1024 * 1024) {
        message.style.color = "red";
        message.textContent = "Photo must be less than 2 MB.";
        return;
    }

    message.style.color = "green";

    message.textContent =
        "Registration Successful! Welcome, " + name + "!";

    console.log("Student registered:", {
        name: name,
        email: document.getElementById("email").value,
        phone: phone,
        course: document.getElementById("course").value
    });

    form.reset();
});

form.addEventListener("reset", function() {
    message.textContent = "";
});