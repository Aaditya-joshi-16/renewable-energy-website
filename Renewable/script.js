// Dark Mode Toggle
document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Renewable Growth Chart (Chart.js)
const ctx = document.getElementById("growthChart").getContext("2d");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["2020", "2021", "2022", "2023", "2024"],
    datasets: [{
      label: "Renewable Energy Growth",
      data: [15, 25, 35, 50, 70],
      borderColor: "green",
      backgroundColor: "rgba(0, 128, 0, 0.2)",
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true }
    }
  }
});

// Solar Calculator
document.getElementById("calculateBtn").addEventListener("click", () => {
  const units = parseFloat(document.getElementById("units").value);
  if (isNaN(units) || units <= 0) {
    document.getElementById("result").textContent = "⚠️ Please enter a valid number of units.";
    return;
  }

  // Example calculation: 1 solar panel = 40 units/month
  const panels = Math.ceil(units / 40);
  const cost = panels * 30000; // ₹30,000 per panel (example)

  document.getElementById("result").textContent =
    `You need around ${panels} solar panels. Estimated cost: ₹${cost.toLocaleString()}`;
});

// Smooth Scroll for Navbar Links
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});
