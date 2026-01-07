// --------- Form Validation ----------
const form = document.getElementById("regForm");

form.addEventListener("submit", function (event) {

    // Confirm Password Validation
    const password = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (password !== confirmPass) {
        alert("Passwords do not match!");
        event.preventDefault();
        return;
    }

    // --------- Age Validation (18 years old) ----------
    const dob = document.getElementById("dob").value;
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    if (age < 18) {
        alert("You must be at least 18 years old to register.");
        event.preventDefault();
    }
});
