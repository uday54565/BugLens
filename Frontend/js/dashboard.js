// =====================================================
// BUGLENS DASHBOARD
// =====================================================

const logoutButton =
    document.getElementById("logoutButton");


// =====================================================
// Load User Information
// =====================================================

function loadUserInformation() {

    /*
     * Later this information will come from:
     *
     * GET /api/users/me
     *
     * For now we use localStorage.
     */

    const user =
        JSON.parse(
            localStorage.getItem(
                "buglens_user"
            ) || "null"
        );


    if (!user) {
        return;
    }


    const userName =
        document.getElementById("userName");

    const userEmail =
        document.getElementById("userEmail");

    const userAvatar =
        document.querySelector(".user-avatar");


    if (user.name) {

        userName.textContent =
            user.name.split(" ")[0];

        userAvatar.textContent =
            user.name
                .charAt(0)
                .toUpperCase();

    }


    if (user.email) {

        userEmail.textContent =
            user.email;

    }

}


// =====================================================
// Logout
// =====================================================

logoutButton.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "buglens_access_token"
        );

        localStorage.removeItem(
            "buglens_user"
        );

        window.location.href =
            "login.html";

    }
);


// =====================================================
// Load Dashboard Stats
// =====================================================

async function loadDashboardStats() {

    /*
     * Later we will replace this with:
     *
     * GET /api/scans/stats
     *
     * For now the dashboard starts at zero.
     */

    const totalScans =
        document.getElementById("totalScans");

    const issuesFound =
        document.getElementById("issuesFound");

    const successfulScans =
        document.getElementById(
            "successfulScans"
        );

    const averageScanTime =
        document.getElementById(
            "averageScanTime"
        );


    totalScans.textContent = "0";

    issuesFound.textContent = "0";

    successfulScans.textContent = "0";

    averageScanTime.textContent = "--";

}


// =====================================================
// Initialize
// =====================================================

loadUserInformation();

loadDashboardStats();