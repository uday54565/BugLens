// =====================================================
// BugLens - Frontend JavaScript
// =====================================================

const scanForm = document.getElementById("scanForm");
const websiteUrl = document.getElementById("websiteUrl");
const scanStatus = document.getElementById("scanStatus");


// =====================================================
// Scan Website
// =====================================================

scanForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const url = websiteUrl.value.trim();

    if (!url) {
        showStatus("Please enter a website URL.", "error");
        return;
    }

    // Basic URL validation
    let parsedUrl;

    try {
        parsedUrl = new URL(url);
    } catch (error) {
        showStatus("Please enter a valid URL.", "error");
        return;
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        showStatus("Only HTTP and HTTPS URLs are supported.", "error");
        return;
    }

    // Disable button while request is being sent
    const scanButton = scanForm.querySelector("button");

    scanButton.disabled = true;
    scanButton.textContent = "Creating Scan...";

    showStatus("Sending scan request...", "loading");


    try {

        /*
         * Backend endpoint
         *
         * We will create this endpoint on the backend:
         *
         * POST /api/scans
         */

        const response = await fetch(
            "http://localhost:5000/api/scans",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    url: url
                })
            }
        );


        const data = await response.json();


        if (!response.ok) {
            throw new Error(
                data.message || "Unable to create scan."
            );
        }


        console.log("Scan created:", data);


        // ---------------------------------------------
        // Successful response
        // ---------------------------------------------

        showStatus(
            `Scan created successfully. Scan ID: ${data.scanId || data.scan?._id || "created"}`,
            "success"
        );


        /*
         * Later we will redirect the user to:
         *
         * /scan.html?id=SCAN_ID
         *
         * where they can see live scan progress.
         */

        if (data.scanId) {

            localStorage.setItem(
                "buglens_current_scan",
                data.scanId
            );

        }


    } catch (error) {

        console.error("Scan Error:", error);

        showStatus(
            error.message || "Something went wrong.",
            "error"
        );

    } finally {

        scanButton.disabled = false;
        scanButton.textContent = "Scan Website";

    }

});


// =====================================================
// Status Message
// =====================================================

function showStatus(message, type) {

    scanStatus.textContent = message;

    scanStatus.className = "scan-status";

    scanStatus.classList.add(`status-${type}`);

}


// =====================================================
// Check if Backend is Running
// =====================================================

async function checkBackendStatus() {

    try {

        const response = await fetch(
            "http://localhost:5000/"
        );

        if (response.ok) {

            console.log(
                "BugLens backend is running."
            );

        }

    } catch (error) {

        console.warn(
            "BugLens backend is not reachable."
        );

    }

}


// Check backend when page loads
checkBackendStatus();