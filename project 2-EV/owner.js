const evForm = document.getElementById('evForm');
const evList = document.getElementById('evList');
const tokenCountDisplay = document.getElementById('tokenCount');

let userTokens = 0; // Simulated user's credit token count
let sharedEVs = [];  // Store shared EVs in runtime (replace with backend in prod)

function calculateTokens(batteryLevel, durationHours) {
  // Token reward algorithm (innovative idea):
  // Tokens = batteryLevel (%) * duration (hours) / 10
  // Encourages lending EVs with higher battery and longer free time
  return Math.floor((batteryLevel * durationHours) / 10);
}

function formatDateTime(dtString) {
  const options = { dateStyle: 'medium', timeStyle: 'short' };
  return new Date(dtString).toLocaleString('en-IN', options);
}

function renderEVList() {
  if (sharedEVs.length === 0) {
    evList.innerHTML = '<p>No EVs shared yet. Be the first!</p>';
    return;
  }
  evList.innerHTML = '';
  sharedEVs.forEach((ev, index) => {
    const evDiv = document.createElement('div');
    evDiv.className = 'ev-item';

    evDiv.innerHTML = `
      <div class="ev-details">
        <p class="ev-owner">${ev.ownerName} - ${ev.evModel}</p>
        <p class="ev-meta">
          Slot: ${formatDateTime(ev.timeSlotStart)} to ${formatDateTime(ev.timeSlotEnd)}<br/>
          Battery: ${ev.batteryLevel}% | Range Left: ${ev.rangeLeft} km<br/>
          Tokens Earned: <span class="token-highlight">${ev.tokensEarned}</span>
        </p>
      </div>
    `;

    evList.appendChild(evDiv);
  });
}

evForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Get form data
  const ownerName = document.getElementById('ownerName').value.trim();
  const evModel = document.getElementById('evModel').value.trim();
  const timeSlotStart = document.getElementById('timeSlotStart').value;
  const timeSlotEnd = document.getElementById('timeSlotEnd').value;
  const batteryLevel = parseInt(document.getElementById('batteryLevel').value);
  const rangeLeft = parseInt(document.getElementById('rangeLeft').value);

  if (new Date(timeSlotEnd) <= new Date(timeSlotStart)) {
    alert('End time must be after start time.');
    return;
  }

  // Calculate duration in hours
  const durationMs = new Date(timeSlotEnd) - new Date(timeSlotStart);
  const durationHours = durationMs / (1000 * 60 * 60);

  // Calculate tokens - for simplicity done here (can be backend too)
  const tokensEarned = calculateTokens(batteryLevel, durationHours);
  userTokens += tokensEarned;

  // Add EV to list
  const newEV = {
    ownerName,
    evModel,
    timeSlotStart,
    timeSlotEnd,
    batteryLevel,
    rangeLeft,
    tokensEarned,
  };

  sharedEVs.push(newEV);
  renderEVList();

  // Update token display
  tokenCountDisplay.innerText = `You have ${userTokens} tokens.`;

  evForm.reset();
});
