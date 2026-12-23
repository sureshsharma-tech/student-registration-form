
document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let course = document.getElementById("course").value;
    let gender = document.getElementById("gender").value;

    document.getElementById("message").innerHTML =
        "Registration Successful! Welcome " + name;

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Course:", course);
    console.log("Gender:", gender);

    document.getElementById("registrationForm").reset();

});
