const websiteInput = document.getElementById('website');
const addWebsiteBtn = document.getElementById('addWebsite');
const websiteList = document.getElementById('websiteList');
const startFocusBtn = document.getElementById('startFocus');
const minutesInput = document.getElementById('minutes');
const allowedUrlInput = document.getElementById('allowedUrl');
const timeLeft = document.getElementById('timeLeft');

let timerInterval;

function loadWebsites() {
  chrome.storage.local.get(['blockedSites'], (result) => {
    const sites = result.blockedSites || [];

    websiteList.innerHTML = '';

    sites.forEach((site, index) => {
      const li = document.createElement('li');
      li.textContent = site;

      li.addEventListener('click', () => {
        sites.splice(index, 1);

        chrome.storage.local.set({ blockedSites: sites }, () => {
          loadWebsites();
        });
      });

      websiteList.appendChild(li);
    });
  });
}


addWebsiteBtn.addEventListener('click', () => {
  const website = websiteInput.value.trim();

  if (!website) return;

  chrome.storage.local.get(['blockedSites'], (result) => {
    const sites = result.blockedSites || [];

    sites.push(website);

    chrome.storage.local.set({ blockedSites: sites }, () => {
      websiteInput.value = '';
      loadWebsites();
    });
  });
});

startFocusBtn.addEventListener('click', () => {
  const minutes = parseInt(minutesInput.value);
  const allowedUrl = allowedUrlInput.value.trim();

  if (!minutes) {
    alert('Enter focus time');
    return;
  }

  const endTime = Date.now() + minutes * 60 * 1000;

  chrome.storage.local.set({
    focusEndTime: endTime,
    focusMode: true,
    allowedUrl: allowedUrl
  });

  startTimer(endTime);
});


function startTimer(endTime) {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    const remaining = endTime - Date.now();

    if (remaining <= 0) {
      clearInterval(timerInterval);
      timeLeft.textContent = 'DONE';

      chrome.storage.local.set({
        focusMode: false
      });

      alert('Focus Session Completed!');
      return;
    }

    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);

    timeLeft.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, 1000);
}

chrome.storage.local.get(['focusEndTime'], (result) => {
  if (result.focusEndTime) {
    startTimer(result.focusEndTime);
  }
});

loadWebsites();