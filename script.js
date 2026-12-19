
const form = document.getElementById("registrationForm");

const fields = ["name", "email", "phone", "year"];

let submittedOnce = false;

// Display error message
function showError(id, message) {
    const field = document.getElementById(id);
    const error = document.getElementById(id + "-error");

    error.textContent = message;

    if (field) {
        field.classList.toggle("invalid", Boolean(message));

        if (message) {
            field.setAttribute("aria-invalid", "true");
        } else {
            field.removeAttribute("aria-invalid");
        }
    }
}

// Form validation
function validateForm() {
    let valid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const year = document.getElementById("year").value;

    // Name validation
    if (name.length < 2) {
        showError("name", "✖ Please enter your full name.");
        valid = false;
    } else {
        showError("name", "");
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("email", "✖ Please enter a valid email address.");
        valid = false;
    } else {
        showError("email", "");
    }

    // Phone validation
    const phonePattern = /^\d{10}$/;

    if (!phonePattern.test(phone)) {
        showError("phone",
            "✖ Phone number must contain exactly 10 digits.");
        valid = false;
    } else {
        showError("phone", "");
    }

    // Year validation
    if (!year) {
        showError("year", "✖ Please select your year of study.");
        valid = false;
    } else {
        showError("year", "");
    }

    // Workshop validation
    const workshop = document.querySelector(
        'input[name="workshop"]:checked'
    );

    const workshopError =
        document.getElementById("workshop-error");

    if (!workshop) {
        workshopError.textContent =
            "✖ Please select a workshop.";
        valid = false;
    } else {
        workshopError.textContent = "";
    }

    // Terms validation
    const terms = document.getElementById("terms");
    const termsError = document.getElementById("terms-error");

    if (!terms.checked) {
        termsError.textContent =
            "✖ Please accept the Terms and Conditions.";

        terms.setAttribute("aria-invalid", "true");
        valid = false;
    } else {
        termsError.textContent = "";
        terms.removeAttribute("aria-invalid");
    }

    return valid;
}

// Submit form
form.addEventListener("submit", function(event) {
    event.preventDefault();

    submittedOnce = true;

    if (!validateForm()) {
        const firstInvalid =
            form.querySelector('[aria-invalid="true"]');

        if (firstInvalid) {
            firstInvalid.focus();
        } else if (!document.querySelector(
            'input[name="workshop"]:checked'
        )) {
            document.getElementById("web").focus();
        }

        return;
    }

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const year =
        document.getElementById("year").value;

    const workshop =
        document.querySelector(
            'input[name="workshop"]:checked'
        ).value;

    // Display confirmation summary
    document.getElementById("summary").innerHTML = `
        <p><strong>Name:</strong> ${escapeHTML(name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Phone:</strong> ${escapeHTML(phone)}</p>
        <p><strong>Year:</strong> ${escapeHTML(year)}</p>
        <p><strong>Workshop:</strong> ${escapeHTML(workshop)}</p>
    `;

    form.hidden = true;

    const success = document.getElementById("success");

    success.hidden = false;
    success.focus();
});

// Safely display user-entered values
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Revalidate fields after first submission
fields.forEach(id => {
    const field = document.getElementById(id);

    field.addEventListener("input", () => {
        if (submittedOnce) {
            validateForm();
        }
    });

    field.addEventListener("change", () => {
        if (submittedOnce) {
            validateForm();
        }
    });
});

// Workshop validation update
document.querySelectorAll(
    'input[name="workshop"]'
).forEach(radio => {
    radio.addEventListener("change", () => {
        if (submittedOnce) {
            validateForm();
        }
    });
});

// Terms validation update
document.getElementById("terms").addEventListener(
    "change", () => {
        if (submittedOnce) {
            validateForm();
        }
    }
);

// Register another student
document.getElementById("reset-btn").addEventListener(
    "click", () => {

        form.reset();

        form.hidden = false;

        document.getElementById("success").hidden = true;

        submittedOnce = false;

        fields.forEach(id => showError(id, ""));

        document.getElementById("workshop-error").textContent = "";

        document.getElementById("terms-error").textContent = "";

        document.getElementById("name").focus();
    }
);
