const apiKey = 'YOUR_API_KEY'; // Replace with your Alpha Vantage API key
let chart;

async function fetchStockData() {
  const symbol = document.getElementById('symbol').value.toUpperCase();
  if (!symbol) return;

  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=5min&apikey=${apiKey}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data['Time Series (5min)']) {
      const timeSeries = data['Time Series (5min)'];
      const times = Object.keys(timeSeries);
      const prices = times.map(time => parseFloat(timeSeries[time]['1. open']));
      const labels = times.reverse();
      const priceData = prices.reverse();

      if (chart) chart.destroy();
      const ctx = document.getElementById('stock-chart').getContext('2d');
      chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: `${symbol} Stock Price`,
            data: priceData,
            borderColor: '#ff6b6b',
            fill: false,
            tension: 0.1
          }]
        },
        options: {
          responsive: true,
          scales: {
            x: {
              ticks: {
                color: 'white'
              }
            },
            y: {
              ticks: {
                color: 'white'
              }
            }
          }
        }
      });

      document.getElementById('stock-name').textContent = symbol;
      document.getElementById('stock-price').textContent = `Current Price: $${priceData[priceData.length - 1].toFixed(2)}`;
      document.getElementById('stock-details').classList.remove('hidden');
    } else {
      alert('Invalid stock symbol or data not available.');
    }
  } catch (error) {
    console.error('Error fetching stock data:', error);
    alert('Failed to fetch stock data.');
  }
}
