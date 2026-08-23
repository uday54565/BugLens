// =====================================================
// BugLens Authentication
// =====================================================

const loginForm =
    document.getElementById("loginForm");

const passwordInput =
    document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const loginStatus =
    document.getElementById("loginStatus");

const loginButton =
    document.getElementById("loginButton");


// =====================================================
// Show / Hide Password
// =====================================================

togglePassword.addEventListener("click", () => {

    const isPassword =
        passwordInput.type === "password";

    passwordInput.type =
        isPassword ? "text" : "password";

    togglePassword.textContent =
        isPassword ? "Hide" : "Show";

    togglePassword.setAttribute(
        "aria-label",
        isPassword
            ? "Hide password"
            : "Show password"
    );

});


// =====================================================
// Login
// =====================================================

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email =
        document.getElementById("email")
            .value
            .trim();

    const password =
        passwordInput.value;


    if (!email || !password) {

        showLoginStatus(
            "Please enter your email and password.",
            "error"
        );

        return;
    }


    loginButton.disabled = true;

    loginButton.textContent =
        "Signing In...";

    showLoginStatus(
        "Authenticating...",
        ""
    );


    try {

        const response = await fetch(
            "http://localhost:3000/api/users/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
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
                "Login failed."
            );

        }


        // =================================================
        // Save JWT token
        // =================================================

        if (data.token) {

            localStorage.setItem(
                "buglens_access_token",
                data.token
            );

        }


        // Save user information if needed later

        if (data.user) {

            localStorage.setItem(
                "buglens_user",
                JSON.stringify(data.user)
            );

        }


        showLoginStatus(
            "Login successful. Redirecting...",
            "success"
        );


        // Redirect to dashboard

        setTimeout(() => {

            window.location.href =
                "dashboard.html";

        }, 700);


    } catch (error) {

        console.error(
            "Login error:",
            error
        );

        showLoginStatus(
            error.message ||
            "Unable to login.",
            "error"
        );


    } finally {

        loginButton.disabled = false;

        loginButton.textContent =
            "Sign In";

    }

});


// =====================================================
// Status Helper
// =====================================================

function showLoginStatus(
    message,
    type
) {

    loginStatus.textContent =
        message;

    loginStatus.className =
        "auth-status";

    if (type) {

        loginStatus.classList.add(type);

    }

}