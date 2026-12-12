google.charts.load('current',{packages:['corechart']});
google.charts.setOnLoadCallback(drawChart);

function drawChart() {

// Set Data
const data = google.visualization.arrayToDataTable([
  ['Websites', 'Number of Active Users', 'User Base Count'],
  ['▶️ Youtube (youtube.com)', 565000000, 1418000000],
  ['🟦 Facebook (facebook.com)', 489000000, 794000000],
  ['X/Twitter (x.com)', 436000000, 615600000],
  ['⚙️ ChatGPT (chatgpt.com)', 418000000, 583000000],
  ['🦋 Bluesky (bsky.app)', 77000000, 94000000],
  ['😸 GitHub (github.com)', 144000000, 224000000],
  ['EA (ea.com)', 540000000, 814000000],
  ['Roblox (roblox.com)', 486000000, 769000000],
]);

// Set Options
const options = {
  title: 'Daily Active User Count on each websites, March 2027'
};

// Draw
const chart = new google.visualization.BarChart(document.getElementById('myChart'));
chart.draw(data, options);

}
