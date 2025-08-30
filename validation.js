function validate(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const msgBox = document.getElementById("message");

    let message = ' ';

    if (email === '') {
        message = "Email is required.";
        msgBox.style.color = "red";
    }
    else if (password === '') {
        message = "Password is required.";
        msgBox.style.color = "red";
    }
    else if (age === '') {
        message = "Age must be between 13 and 100.";
        msgBox.style.color = "red";
    }
    else {
        message = "You have successfully logged in!";
        msgBox.style.color = "green";
    }

    msgBox.innerText = message;

}