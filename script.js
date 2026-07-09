// Logistics Chart Example
const ctx = document.getElementById('logisticsChart').getContext('2d');
const logisticsChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Shipments',
        data: [100, 120, 90, 110, 120],
        borderColor: '#38bdf8',
        fill: false
      },
      {
        label: 'Deliveries',
        data: [80, 95, 70, 85, 100],
        borderColor: '#22c55e',
        fill: false
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

// Example refresh button
document.getElementById('refresh').addEventListener('click', () => {
  alert("Logistics data refreshed!");
});
