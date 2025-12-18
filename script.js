document.addEventListener('DOMContentLoaded', () => {
    
    // Visit Counter Logic
    const visitElement = document.getElementById('visit-count');
    let count = 12453;
    
    // Update count every 5 seconds slightly
    setInterval(() => {
        count += Math.floor(Math.random() * 2);
        if(visitElement) visitElement.textContent = count;
    }, 5000);

    // Smooth Scrolling for all links starting with #
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            // In a real scenario, this would scroll to ID
            // For now, we just prevent default jump
        });
    });

    // Make cards clickable
    document.querySelectorAll('.character-card, .dao-card').forEach(card => {
        card.addEventListener('click', () => {
            alert("This agent/DAO card was clicked!");
        });
    });
});

// Global functions for buttons
function handleTurnOff() {
    if (confirm("Are you sure you want to turn off the computer? You'll have to restart to view the site again!")) {
        alert("Computer shutting down... Bye!");
        document.body.style.filter = "grayscale(100%) brightness(0.2)";
        document.body.style.pointerEvents = "none";
        
        // Add a restart button overlay
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.display = 'flex';
        overlay.style.flexDirection = 'column';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = '9999';
        overlay.style.pointerEvents = 'auto'; // Re-enable pointer events for the button
        
        overlay.innerHTML = `
            <div style="text-align: center; color: white; font-family: monospace;">
                <h1 style="font-size: 2em; margin-bottom: 20px;">SYSTEM HALTED</h1>
                <button onclick="window.location.reload()" style="background: black; color: white; border: 2px solid white; padding: 10px 20px; cursor: pointer; font-family: monospace; font-size: 1.2em;">RESTART SYSTEM</button>
            </div>
        `;
        document.body.appendChild(overlay);
    }
}

function handleNavClick(mode) {
    alert(`Navigating to ${mode} mode... (This is a demo)`);
}

// Attach to window so onclick works in HTML
window.handleTurnOff = handleTurnOff;
window.handleNavClick = handleNavClick;

// Function to open the modal with specific content
function openLoreModal(type) {
    const modal = document.getElementById('customModal');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    
    modal.style.display = 'flex';

    if (type === 'x') {
        title.innerText = 'X';
        body.innerHTML = `
            <h3>My X / Twitter</h3>
            <img src="https://via.placeholder.com/400x200?text=Your+X+Profile+Image" alt="X Profile">
            <p>Follow the journey here:</p>
            <a href="https://x.com/yourusername" target="_blank" class="link-box" style="text-decoration:none; display:inline-block;">GO TO X</a>
        `;
    } 
    else if (type === 'community') {
        title.innerText = 'COMMUNITY';
        body.innerHTML = `
            <h3>Join the Community</h3>
            <img src="https://via.placeholder.com/400x200?text=Community+Banner" alt="Community">
            <p>Join our Discord or Telegram to connect with other builders.</p>
            <a href="#" class="link-box" style="text-decoration:none; display:inline-block;">JOIN DISCORD</a>
        `;
    }
    else if (type === 'ai') {
        title.innerText = 'AI TOOLS';
        body.innerHTML = `
            <h3>Recommended AI Tools</h3>
            <ul>
                <li><strong>Midjourney:</strong> Best for high-fidelity art.</li>
                <li><strong>Gemini:</strong> Powerful reasoning and research.</li>
                <li><strong>ChatGPT:</strong> Daily task automation.</li>
            </ul>
            <p>Use these tools to enhance your DAO experience.</p>
        `;
    }
    else if (type === 'lore') {
        title.innerText = 'DAOSLORE.FUN';
        body.innerHTML = `
            <h3>The Lore of Every DAO</h3>
            <p>In the beginning, there was only code. Then came the decentralization...</p>
            <hr>
            <p><strong>AIM:</strong> The first intelligence to wake up.</p>
            <p><strong>METCHAN:</strong> The digital star of the Metaverse.</p>
            <p>Choose an entity from the gallery below to learn more about their specific story.</p>
        `;
    }
    else if (type === 'daoslore') {
        title.innerText = 'DAOSLORE STATS';
        body.innerHTML = `
            <h3>DAO Performance & Stats</h3>
            <table class="dao-stats-table">
                <tr><th>DAO Name</th><th>Status</th><th>Fundraise</th><th>ATH</th></tr>
                <tr><td>Solar Punk</td><td>Success</td><td>50 ETH</td><td>$4.2M</td></tr>
                <tr><td>Neon City</td><td>Active</td><td>120 ETH</td><td>$1.8M</td></tr>
                <tr><td>Glitch Art</td><td>Success</td><td>30 ETH</td><td>$0.9M</td></tr>
            </table>
            <p style="margin-top:15px;">Click the main gallery cards for deeper technical analysis.</p>
        `;
    }
}

function closeLoreModal() {
    document.getElementById('customModal').style.display = 'none';
}

// Close modal if user clicks outside of the window
window.onclick = function(event) {
    const modal = document.getElementById('customModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Function to handle switching tabs within each DAO card
document.querySelectorAll('.step-nav div').forEach(tab => {
    tab.addEventListener('click', () => {
        const card = tab.closest('.lore-card'); // Find the specific card
        const stepName = tab.innerText.toLowerCase(); // Get 'pic', 'story', etc.

        // 1. Remove 'active' class from all tabs in this card
        card.querySelectorAll('.step-nav div').forEach(t => t.classList.remove('active-tab'));
        
        // 2. Add 'active' class to the clicked tab
        tab.classList.add('active-tab');

        // 3. Hide all content sections in this card
        card.querySelectorAll('.step-content-section').forEach(section => {
            section.style.display = 'none';
        });

        // 4. Show the section that matches the tab name
        card.querySelector(`.content-${stepName}`).style.display = 'block';
    });
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lore-card').forEach(card => {
    const tabs = card.querySelectorAll('.step-nav div');
    const sections = card.querySelectorAll('.step-content-section');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const step = tab.dataset.step;

        // Reset tabs
        tabs.forEach(t => t.classList.remove('active-tab'));
        tab.classList.add('active-tab');

        // Hide sections
        sections.forEach(sec => sec.style.display = 'none');

        // Show selected section
        card.querySelector(`.content-${step}`).style.display = 'block';
      });
    });

    // Default state
    sections.forEach(sec => sec.style.display = 'none');
    card.querySelector('.content-pic').style.display = 'block';
  });
});

function switchStep(tabElement, stepName) {
    const card = tabElement.closest('.lore-card');
    
    // Reset tabs in this specific card
    card.querySelectorAll('.step-nav div').forEach(t => t.classList.remove('active-tab'));
    tabElement.classList.add('active-tab');

    // Hide all sections in this specific card
    card.querySelectorAll('.step-content-section').forEach(section => {
        section.style.display = 'none';
    });

    // Show the target section
    card.querySelector(`.content-${stepName}`).style.display = 'block';
}

// Attach to window so HTML can access it
window.switchStep = switchStep;

document.querySelectorAll('.lore-card').forEach(card => {
  const tabs = card.querySelectorAll('.step-nav div');
  const sections = card.querySelectorAll('.step-content-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const step = tab.dataset.step;

      tabs.forEach(t => t.classList.remove('active-tab'));
      tab.classList.add('active-tab');

      sections.forEach(sec => {
        sec.classList.remove('active');
        sec.style.display = 'none';
      });

      const target = card.querySelector(`.content-${step}`);
      target.style.display = 'block';
      requestAnimationFrame(() => target.classList.add('active'));

      // URL hash (per card)
      history.replaceState(null, '', `#${step}`);
    });
  });
});

window.addEventListener('load', () => {
  const hash = location.hash.replace('#', '');
  if (!hash) return;

  document.querySelectorAll('.lore-card').forEach(card => {
    const tab = card.querySelector(`[data-step="${hash}"]`);
    if (tab) tab.click();
  });
});
if (window.innerWidth < 768) {
  document.querySelectorAll('.lore-card').forEach(card => {
    const storyTab = card.querySelector('[data-step="story"]');
    if (storyTab) storyTab.click();
  });
}

export const loreData = [
  {
    name: "AI16Z",
    image: "/ai16.jpg",
    story: "The first AI-managed venture fund.",
    fundraise: "Decentralized AI capital coordination.",
    ath: "100x+"
  },
  {
    name: "AICC",
    image: "/AICC.PNG",
    story: "AI Culture Collective.",
    fundraise: "Crypto x AI index DAO.",
    ath: "40x"
  },
  {
    name: "L8CAP",
    image: "/l8cap.jpeg",
    story: "Extremely late is the strategy.",
    fundraise: "Blue-chip culture conviction.",
    ath: "420 SOL"
  }
];

export const loredata = [
  {
    name: "AI16Z",
    image: "/images/ai16z.jpg",
    story: "The first AI-managed venture fund...",
    fundraise: "Autonomous capital via AI agents.",
    ath: "100x+"
  },
  {
    name: "AICC",
    image: "/images/aicc.jpg",
    story: "A collective focused on AI culture...",
    fundraise: "Crypto x AI index DAO.",
    ath: "40x"
  },
  {
    name: "L8CAP",
    image: "/images/l8cap.jpg",
    story: "Late is power...",
    fundraise: "Extremely late conviction strategy.",
    ath: "420 SOL"
  },
  {
    name: "PHARMA",
    image: "/images/pharma.jpg",
    story: "Synthetic pharma intelligence...",
    fundraise: "AI-generated molecule funding.",
    ath: "$1.8k mcap"
  }
];
