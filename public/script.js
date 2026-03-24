// Fetch live status from /api/status and populate the stats grid
async function loadStatus() {
	try {
		const res = await fetch("/api/status");
		const json = await res.json();
		const dot = document.getElementById("statusDot");
		const grid = document.getElementById("statsGrid");

		dot.classList.add(json.status === "ok" ? "ok" : "error");

		const dbStatus = json.database?.status ?? "unknown";
		const dbConnected = dbStatus === "connected";

		grid.innerHTML = `
          <div class="stat">
            <div class="stat-label">App</div>
            <div class="stat-value accent">${json.app} v${json.version}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Uptime</div>
            <div class="stat-value accent2">${json.uptime}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Database</div>
            <div class="stat-value" style="color:${dbConnected ? 'var(--accent)' : 'var(--danger)'}">
              ${dbStatus}
            </div>
          </div>
          <div class="stat">
            <div class="stat-label">Environment</div>
            <div class="stat-value">${json.environment}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Node</div>
            <div class="stat-value">${json.system?.nodeVersion}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Memory</div>
            <div class="stat-value">${json.system?.memoryUsageMB} MB</div>
          </div>
        `;
	} catch (err) {
		document.getElementById("statusDot").classList.add("error");
		console.error("Status fetch failed:", err);
	}
}

loadStatus();
// Refresh stats every 10 seconds
setInterval(loadStatus, 10_000);