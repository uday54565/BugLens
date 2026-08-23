// =====================================================
// BugLens Registration
// =====================================================

const registerForm =
    document.getElementById("registerForm");

const passwordInput =
    document.getElementById("password");

const confirmPasswordInput =
    document.getElementById("confirmPassword");

const togglePassword =
    document.getElementById("togglePassword");

const toggleConfirmPassword =
    document.getElementById("toggleConfirmPassword");

const registerStatus =
    document.getElementById("registerStatus");

const registerButton =
    document.getElementById("registerButton");


// =====================================================
// Password Visibility
// =====================================================

togglePassword.addEventListener("click", () => {

    const hidden =
        passwordInput.type === "password";

    passwordInput.type =
        hidden ? "text" : "password";

    togglePassword.textContent =
        hidden ? "Hide" : "Show";

});


toggleConfirmPassword.addEventListener("click", () => {

    const hidden =
        confirmPasswordInput.type === "password";

    confirmPasswordInput.type =
        hidden ? "text" : "password";

    toggleConfirmPassword.textContent =
        hidden ? "Hide" : "Show";

});


// =====================================================
// Register
// =====================================================

registerForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        const fullName =
            document.getElementById("name")
                .value
                .trim();


        const username =
            document.getElementById("username")
                .value
                .trim();


        const email =
            document.getElementById("email")
                .value
                .trim();


        const password =
            passwordInput.value;


        const confirmPassword =
            confirmPasswordInput.value;


        // =================================================
        // Validation
        // =================================================

        if (
            !fullName ||
            !username ||
            !email ||
            !password
        ) {

            showRegisterStatus(
                "Please fill in all required fields.",
                "error"
            );

            return;
        }


        if (username.length < 3) {

            showRegisterStatus(
                "Username must contain at least 3 characters.",
                "error"
            );

            return;
        }


        if (password.length < 8) {

            showRegisterStatus(
                "Password must contain at least 8 characters.",
                "error"
            );

            return;
        }


        if (password !== confirmPassword) {

            showRegisterStatus(
                "Passwords do not match.",
                "error"
            );

            return;
        }


        // =================================================
        // Loading
        // =================================================

        registerButton.disabled = true;

        registerButton.textContent =
            "Creating Account...";


        showRegisterStatus(
            "Creating your account...",
            ""
        );


        try {

            const response = await fetch(
                "http://localhost:3000/api/users/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        fullName,
                        username,
                        email,
                        password
                    })
                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Registration failed."
                );

            }


            // =================================================
            // Success
            // =================================================

            showRegisterStatus(
                "Account created successfully. Redirecting...",
                "success"
            );


            setTimeout(() => {

                window.location.href =
                    "login.html";

            }, 1000);


        } catch (error) {

            console.error(
                "Registration error:",
                error
            );

            showRegisterStatus(
                error.message ||
                "Unable to create account.",
                "error"
            );


        } finally {

            registerButton.disabled = false;

            registerButton.textContent =
                "Create Account";

        }

    }
);


// =====================================================
// Status
// =====================================================

function showRegisterStatus(
    message,
    type
) {

    registerStatus.textContent =
        message;

    registerStatus.className =
        "auth-status";

    if (type) {

        registerStatus.classList.add(type);

    }

}