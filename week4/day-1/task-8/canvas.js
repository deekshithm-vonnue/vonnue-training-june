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
const valueScale = chartHeight / maxValue;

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

  data.forEach((item, index) => {
    const x = padding.left + index * (barWidth + barGap) + barGap / 2;
    const barHeight = item.value * valueScale;
    const y = 400 - padding.bottom - barHeight;

    // Draw bar with gradient
    const gradient = ctx.createLinearGradient(x, y, x, 400 - padding.bottom);
    gradient.addColorStop(0, "#4A90E2");
    gradient.addColorStop(1, "#e71414");
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, barWidth, barHeight);

    // Draw value label on top of bar
    ctx.fillStyle = "#333";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.fillText(item.value.toLocaleString(), x + barWidth / 2, y - 5);

    // Draw x-axis label
    ctx.fillText(item.label, x + barWidth / 2, 400 - padding.bottom + 20);
  });

  // Draw y-axis labels
  const ySteps = 5;
  for (let i = 0; i <= ySteps; i++) {
    const value = (maxValue / ySteps) * i;
    const y = 400 - padding.bottom - value * valueScale;

    ctx.fillStyle = "#666";
    ctx.font = "12px Arial";
    ctx.textAlign = "right";
    ctx.fillText(value.toLocaleString(), padding.left - 10, y + 4);

    // Draw grid line
    ctx.strokeStyle = "#E0E0E0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(800 - padding.right, y);
    ctx.stroke();
  }
}
//drawBarChart(ctx, data);

function animateBarChart(ctx, data, duration = 1000) {
  const startTime = performance.now();

  function animate(curretnTime) {
    const elapsed = curretnTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function for smooth animation
    const easeOutQuad = (t) => t * (2 - t);
    const easedProgress = easeOutQuad(progress);

    // Clear and redraw with animated heights
    ctx.clearRect(0, 0, 800, 400);

    // Draw static elements (axes, grid)
    drawAxes(ctx);

    data.forEach((item, index) => {
      const x = padding.left + index * (barWidth + barGap) + barGap / 2;
      const finalHeight = item.value * valueScale;
      const currentHeight = finalHeight * easedProgress;
      const y = 400 - padding.bottom - currentHeight;

      // Draw bar with gradient
      const gradient = ctx.createLinearGradient(x, y, x, 400 - padding.bottom);
      gradient.addColorStop(0, "#4A90E2");
      gradient.addColorStop(1, "#e71414");
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, currentHeight);
    });

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      data.forEach((item, index) => {
        const x = padding.left + index * (barWidth + barGap) + barGap / 2;
        const barHeight = item.value * valueScale;
        const y = 400 - padding.bottom - barHeight;

        // Draw bar with gradient
        const gradient = ctx.createLinearGradient(
          x,
          y,
          x,
          400 - padding.bottom,
        );
        gradient.addColorStop(0, "#4A90E2");
        gradient.addColorStop(1, "#e71414");
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Draw value label on top of bar
        ctx.fillStyle = "#333";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText(item.value.toLocaleString(), x + barWidth / 2, y - 5);

        // Draw x-axis label
        ctx.fillText(item.label, x + barWidth / 2, 400 - padding.bottom + 20);
      });

      // Draw y-axis labels
      const ySteps = 5;
      for (let i = 0; i <= ySteps; i++) {
        const value = (maxValue / ySteps) * i;
        const y = 400 - padding.bottom - value * valueScale;

        ctx.fillStyle = "#666";
        ctx.font = "12px Arial";
        ctx.textAlign = "right";
        ctx.fillText(value.toLocaleString(), padding.left - 10, y + 4);

        // Draw grid line
        ctx.strokeStyle = "#E0E0E0";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(800 - padding.right, y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}

function drawAxes() {
  //draw axes
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, 400 - padding.bottom);
  ctx.lineTo(800 - padding.right, 400 - padding.bottom);
  ctx.stroke();
}

animateBarChart(ctx, data, 1000);

// Track hover state
let hoveredBar = null;

canvas.addEventListener("mousemove", (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  // Check each bar for hover
  let newHoveredBar = null;
  data.forEach((item, index) => {
    const barX = padding.left + index * (barWidth + barGap) + barGap / 2;
    const barHeight = item.value * valueScale;
    const barY = 400 - padding.bottom - barHeight;

    if (
      x >= barX &&
      x <= barX + barWidth &&
      y >= barY &&
      y <= 400 - padding.bottom
    ) {
      newHoveredBar = index;
    }

    if (hoveredBar !== newHoveredBar) {
      hoveredBar = newHoveredBar;
      redrawChart();
    }
  });
});

function redrawChart() {
  drawBarChart(ctx, data);

  // Draw tooltip for hovered bar
  if (hoveredBar !== null) {
    const item = data[hoveredBar];
    const barX = padding.left + hoveredBar * (barWidth + barGap) + barGap / 2;
    const barHeight = item.value * valueScale;
    const barY = 400 - padding.bottom - barHeight;

    //Tooltip background
    const tooltipText = `${item.label}: Rs.${item.value.toLocaleString()}`;
    ctx.font = "10px Arial";
    const textWidth = ctx.measureText(tooltipText).width;
    const tooltipX = barX + barWidth / 2 - textWidth / 2 - 10;
    const tooltipY = barY - 40;

    ctx.fillStyle = "rgb(0,0,0,0.8)";
    ctx.fillRect(tooltipX, tooltipY, textWidth + 20, 30);

    // Tooltip text
    ctx.fillStyle = "#FFF";
    ctx.textAlign = "center";
    ctx.fillText(tooltipText, barX + barWidth / 2, tooltipY + 20);
  }
}

function saveCanvas() {
  const charImg = document.getElementById("chartCanvas");
  const dataURL = charImg.toDataURL("PNG");
  console.log(dataURL);
  const exporting = document.getElementById("export");
  exporting.href = dataURL;
}
