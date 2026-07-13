//

const canvas = document.getElementById("chartCanvas");
const ctx = canvas.getContext("2d");

// Handle high-DPI displays
const dpr = window.devicePixelRatio || 1;
canvas.width = 800 * dpr;
canvas.height = 400 * dpr;
canvas.style.width = "800px";
canvas.style.height = "400px";
ctx.scale(dpr, dpr);

const data = [
  { label: "Jan", value: 45000 },
  { label: "Feb", value: 62000 },
  { label: "Mar", value: 58000 },
  { label: "April", value: 71000 },
  { label: "Jun", value: 43000 },
  { label: "July", value: 69000 },
  { label: "Sep", value: 38000 },
  { label: "Oct", value: 21000 },
  { label: "Nov", value: 55000 },
  { label: "Dec", value: 12000 },
];

//chart dimensions and padding
const padding = { top: 40, right: 40, bottom: 60, left: 60 };
const chartWidth = 800 - padding.left - padding.right;
const chartHeight = 400 - padding.top - padding.bottom;

//Calculate scale factors
const maxValue = Math.max(...data.map((d) => d.value));
const barWidth = (chartWidth / data.length) * 0.8;
const barGap = (chartWidth / data.length) * 0.2;
const ValueScale = chartHeight / maxValue;

function drawBarChart(ctx, data) {
  //clear Canvas
  ctx.clearRect(0, 0, 800, 400);

  //draw axes
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, 400 - padding.bottom);
  ctx.lineTo(800 - padding.right, 400 - padding.bottom);
  ctx.stroke();

  // Draw bars and labels

  data.forEach((items, index) => {
    const x = padding.left + index * (barWidth + barGap) + barGap / 2;
    const barHeight = items.value * ValueScale;
    const y = 400 - padding.bottom - barHeight;

    // Draw bar with gradient
    const gradient = ctx.createLinearGradient(x, y, x, 400 - padding.bottom);
    gradient.addColorStop(0, "#4A90E2");
    gradient.addColorStop(1, "#e71414");
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, barWidth, barHeight);
  });
}
drawBarChart(ctx, data);
