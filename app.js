let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let fatherName = document.getElementById("fatherName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let cnic = document.getElementById("cnic").value.trim();
    let course = document.getElementById("course").value;
    let address = document.getElementById("address").value.trim();

    let message = document.getElementById("message");

    // Empty field validation
    if (
        name === "" ||
        fatherName === "" ||
        email === "" ||
        phone === "" ||
        cnic === "" ||
        course === "" ||
        address === ""
    ) {
        message.innerHTML = "Please fill all fields.";
        message.style.color = "red";
        return;
    }

    // Phone validation
    let phonePattern = /^03[0-9]{9}$/;

    if (!phonePattern.test(phone)) {
        message.innerHTML = "Enter a valid phone number.";
        message.style.color = "red";
        return;
    }

    // CNIC validation
    let cnicPattern = /^[0-9]{5}-[0-9]{7}-[0-9]$/;

    if (!cnicPattern.test(cnic)) {
        message.innerHTML = "Enter CNIC in correct format.";
        message.style.color = "red";
        return;
    }

    message.innerHTML = "Registration Successful!";
    message.style.color = "green";

});
