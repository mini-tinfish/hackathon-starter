// main.js — starter JS for your hackathon project

// Test the /api/hello protected route from the dashboard
async function testApi() {
    const output = document.getElementById("api-result");
    if (!output) return;

    output.textContent = "Loading...";

    try {
        const res = await fetch("/api/hello");
        const data = await res.json();
        output.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        output.textContent = "Error: " + err.message;
    }
}

// Generic helper: POST JSON to a Flask route and get JSON back
async function postJSON(url, payload) {
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return res.json();
}

// Generic helper: GET JSON from a Flask route
async function getJSON(url) {
    const res = await fetch(url);
    return res.json();
}
