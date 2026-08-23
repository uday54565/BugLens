// =====================================================
// BUGLENS WEBSITE SCANNER
// =====================================================

const scanForm =
    document.getElementById("scanForm");

const websiteUrl =
    document.getElementById("websiteUrl");

const scanButton =
    document.getElementById("scanButton");

const scanningState =
    document.getElementById("scanningState");

const scannerContainer =
    document.querySelector(".scanner-container");

const scanProgress =
    document.getElementById("scanProgress");

const scanProgressText =
    document.getElementById("scanProgressText");

const scanResult =
    document.getElementById("scanResult");

const newScanButton =
    document.getElementById("newScanButton");

const logoutButton =
    document.getElementById("logoutButton");


// =====================================================
// User Information
// =====================================================

function loadUser() {

    const user =
        JSON.parse(
            localStorage.getItem(
                "buglens_user"
            ) || "null"
        );


    if (!user) {
        return;
    }


    const email =
        document.getElementById("userEmail");

    const avatar =
        document.querySelector(".user-avatar");


    if (user.email) {
        email.textContent =
            user.email;
    }


    if (user.name) {

        avatar.textContent =
            user.name
                .charAt(0)
                .toUpperCase();

    }

}


// =====================================================
// Start Scan
// =====================================================

scanForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        let url =
            websiteUrl.value.trim();


        if (!url) {
            return;
        }


        // ---------------------------------------------
        // Normalize URL
        // ---------------------------------------------

        if (
            !url.startsWith("http://") &&
            !url.startsWith("https://")
        ) {

            url =
                "https://" + url;

        }


        // ---------------------------------------------
        // Validate URL
        // ---------------------------------------------

        try {

            new URL(url);

        } catch {

            alert(
                "Please enter a valid website URL."
            );

            return;
        }


        // ---------------------------------------------
        // Show scanning state
        // ---------------------------------------------

        scannerContainer.classList.add(
            "hidden"
        );

        scanningState.classList.remove(
            "hidden"
        );


        scanButton.disabled = true;


        await runScan(url);

    }
);


// =====================================================
// Scan Animation
// =====================================================

async function runScan(url) {

    const steps = [
        {
            text: "Connecting to target website",
            progress: 15
        },

        {
            text: "Inspecting website structure",
            progress: 35
        },

        {
            text: "Checking links and images",
            progress: 55
        },

        {
            text: "Detecting technical issues",
            progress: 75
        },

        {
            text: "Generating analysis report",
            progress: 95
        }
    ];


    for (
        let i = 0;
        i < steps.length;
        i++
    ) {

        scanProgressText.textContent =
            steps[i].text;

        scanProgress.style.width =
            steps[i].progress + "%";


        updateStep(i);


        await delay(900);

    }


    // =================================================
    // BACKEND CONNECTION
    // =================================================

    /*
     * THIS IS WHERE OUR REAL BACKEND WILL BE CONNECTED.
     *
     * Endpoint:
     *
     * POST /api/scans
     *
     * Body:
     *
     * {
     *     "url": "https://example.com"
     * }
     *
     * Backend will then use the scanning engine
     * to analyze the website.
     */


    try {

        const token =
            localStorage.getItem(
                "buglens_access_token"
            );


        const response =
            await fetch(
                "http://localhost:5000/api/scans",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        ...(token && {
                            Authorization:
                                `Bearer ${token}`
                        })
                    },

                    body: JSON.stringify({
                        url
                    })
                }
            );


        if (!response.ok) {

            throw new Error(
                "Scan request failed."
            );

        }


        const data =
            await response.json();


        showResult(
            url,
            data
        );


    } catch (error) {

        console.error(
            "Scanner error:",
            error
        );


        /*
         * For now we show a demo result
         * if the backend isn't running.
         *
         * Later this fallback will be removed.
         */

        showResult(
            url,
            {
                issues: 0,
                links: 0,
                images: 0,
                duration: "--"
            }
        );

    }

}


// =====================================================
// Update Scan Step
// =====================================================

function updateStep(index) {

    const steps =
        document.querySelectorAll(
            ".scan-step"
        );


    steps.forEach(
        (step, i) => {

            step.classList.toggle(
                "active",
                i === index
            );

        }
    );

}


// =====================================================
// Show Result
// =====================================================

function showResult(
    url,
    data
) {

    scanningState.classList.add(
        "hidden"
    );


    scanResult.classList.remove(
        "hidden"
    );


    document.getElementById(
        "resultUrl"
    ).textContent = url;


    document.getElementById(
        "resultIssues"
    ).textContent =
        data.issues ?? 0;


    document.getElementById(
        "resultLinks"
    ).textContent =
        data.links ?? 0;


    document.getElementById(
        "resultImages"
    ).textContent =
        data.images ?? 0;


    document.getElementById(
        "resultDuration"
    ).textContent =
        data.duration ?? "--";

}


// =====================================================
// New Scan
// =====================================================

newScanButton.addEventListener(
    "click",
    () => {

        scanResult.classList.add(
            "hidden"
        );

        scannerContainer.classList.remove(
            "hidden"
        );

        websiteUrl.value = "";

        scanProgress.style.width = "0%";

        scanButton.disabled = false;

    }
);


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
// Utility
// =====================================================

function delay(ms) {

    return new Promise(
        resolve => setTimeout(
            resolve,
            ms
        )
    );

}


// =====================================================
// Initialize
// =====================================================

loadUser();