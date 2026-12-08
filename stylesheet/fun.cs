
/* --- Featured Live Applet Banner --- */
.featured-applet {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 24px;
  align-items: center;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  padding: 24px;
}

.controls-row {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 16px;
}

.controls-row label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
}

.controls-row input[type="range"] {
  accent-color: var(--accent);
  cursor: pointer;
}

.canvas-box {
  background-color: #0d0f15;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
}

#wave-canvas {
  width: 100%;
  height: auto;
  display: block;
}

/* --- Filter Bar --- */
.filter-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.filter-header h2 {
  margin-bottom: 0;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  background-color: var(--bg-card);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 7px 15px;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  color: #ffffff;
  border-color: var(--accent);
}

.filter-btn.active {
  background-color: var(--accent);
  color: #ffffff;
  border-color: var(--accent);
}

/* --- Project Cards & Status Badges --- */
.project-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.project-card.hidden {
  display: none;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.card-top .stat-score {
  margin-bottom: 0;
}

.status-pill {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-pill.live {
  background-color: rgba(74, 222, 128, 0.15);
  color: #4ade80;
}

.status-pill.building {
  background-color: rgba(108, 140, 255, 0.18);
  color: #8ea6ff;
}

.status-pill.planned {
  background-color: rgba(250, 204, 21, 0.15);
  color: #facc15;
}

.card-link {
  display: inline-block;
  margin-top: 14px;
  color: var(--accent);
  font-weight: 700;
  text-decoration: none;
  font-size: 15px;
}

.card-link:hover {
  text-decoration: underline;
}

.card-muted {
  display: inline-block;
  margin-top: 14px;
  color: var(--text-muted);
  font-size: 14px;
  font-style: italic;
}

@media (max-width: 840px) {
  .featured-applet {
    grid-template-columns: 1fr;
  }
}
