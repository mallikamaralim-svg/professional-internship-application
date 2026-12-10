
const form = document.getElementById("internshipForm");

const resumeInput = document.getElementById("resume");

const message = document.getElementById("message");


// FORM SUBMISSION

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // GET FORM VALUES

    const firstName =
        document.getElementById("firstName").value.trim();

    const lastName =
        document.getElementById("lastName").value.trim();

    const phone =
        document.getElementById("phone").value;

    const cgpa =
        Number(document.getElementById("cgpa").value);

    const graduation =
        document.getElementById("graduation").value;

    const resume =
        resumeInput.files[0];


    // NAME VALIDATION

    if (firstName.length < 2 || lastName.length < 2) {
        alert("Please enter your valid full name.");
        return;
    }


    // PHONE VALIDATION

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10 digit phone number.");
        return;
    }


    // CGPA VALIDATION

    if (cgpa < 0 || cgpa > 10) {
        alert("CGPA must be between 0 and 10.");
        return;
    }


    // GRADUATION YEAR VALIDATION

    if (!/^\d{4}$/.test(graduation) ||
        Number(graduation) < 2020 ||
        Number(graduation) > 2040) {

        alert("Please enter a valid graduation year.");
        return;
    }


    // RESUME VALIDATION

    if (!resume) {
        alert("Please upload your resume.");
        return;
    }

    if (resume.type !== "application/pdf") {
        alert("Please upload your resume in PDF format.");
        return;
    }

    if (resume.size > 5 * 1024 * 1024) {
        alert("Resume size should not exceed 5 MB.");
        return;
    }


    // SUCCESS MESSAGE

    const fullName = firstName + " " + lastName;

    message.textContent =
        "Congratulations, " + fullName +
        "! Your internship application has been submitted successfully.";

    message.classList.add("success");

    alert("Application submitted successfully!");


    // RESET FORM

    form.reset();

});


// CLEAR SUCCESS MESSAGE WHEN RESETTING

form.addEventListener("reset", function() {

    message.textContent = "";

    message.classList.remove("success");

});
