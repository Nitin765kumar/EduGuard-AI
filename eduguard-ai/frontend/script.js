let chartInstance = null;

// ➕ Add Subject
function addSubject() {
    const container = document.getElementById("subjects");

    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "Enter Marks";
    input.className = "subject";

    container.insertBefore(input, container.firstChild);
}


// 📊 Analyze
async function analyze() {
    try {
        const inputs = document.querySelectorAll(".subject");

        let data = {};
        let values = [];

        inputs.forEach((input, index) => {
            if (!input.value) return;

            let marks = parseInt(input.value);
            data["subject" + (index + 1)] = marks;
            values.push(marks);
        });

        if (values.length === 0) {
            alert("Enter marks!");
            return;
        }

        // 🔥 Risk Level
        let avg = values.reduce((a, b) => a + b, 0) / values.length;

        let risk = "";
        if (avg < 40) risk = "High Risk 🔴";
        else if (avg < 70) risk = "Medium Risk 🟡";
        else risk = "Low Risk 🟢";

        document.getElementById("risk").innerHTML = `Risk Level: ${risk}`;

        // 📊 Graph
        updateChart(values);

        // ⏳ Loading UI
        document.getElementById("result").innerHTML = "⏳ Generating study plan...";

        // 🔗 API Call
        const response = await fetch("http://127.0.0.1:5000/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        // 🔥 IMPORTANT: response check
        if (!response.ok) {
            throw new Error("Server not responding");
        }

        let result;

        try {
            result = await response.json();
        } catch {
            throw new Error("Invalid JSON from backend");
        }

        console.log("Backend Result:", result);

        // 🔥 Format Study Plan
        let formattedPlan = (result.study_plan || "No plan available")
            .split("\n")
            .map(line => line.trim())
            .filter(line => line !== "")
            .map(line => `<div style="margin-bottom:8px;">${line}</div>`)
            .join("");

        // 🔥 Weak subjects safe handling
        let weak = (result.weak_subjects && result.weak_subjects.length > 0)
            ? result.weak_subjects.map(s => `<span class="tag">${s}</span>`).join(" ")
            : "None 🎉";

        document.getElementById("result").innerHTML = `
            <h3>Weak Subjects: ${weak}</h3>

            <div class="plan-card">
                <h3>📘 Personalized Study Plan</h3>
                ${formattedPlan}
                <p class="motivation">✨ Stay consistent and improve daily!</p>
            </div>
        `;

    } catch (error) {
        console.error("Frontend Error:", error);

        document.getElementById("result").innerHTML = `
            ❌ Error fetching data <br>
            <small>${error.message}</small>
        `;
    }
}


// 📊 Chart
function updateChart(values) {
    const ctx = document.getElementById("chart").getContext("2d");

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: values.map((_, i) => "Subject " + (i + 1)),
            datasets: [{
                label: "Marks",
                data: values,
                backgroundColor: [
                    "rgba(255, 99, 132, 0.7)",
                    "rgba(54, 162, 235, 0.7)",
                    "rgba(255, 206, 86, 0.7)",
                    "rgba(75, 192, 192, 0.7)",
                    "rgba(153, 102, 255, 0.7)"
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { ticks: { color: "#fff" } },
                y: { ticks: { color: "#fff" } }
            },
            plugins: {
                legend: { labels: { color: "#fff" } }
            }
        }
    });
}