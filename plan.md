# 🚀 Trader's Edge: Future Roadmap & Feature Creation Plan

This document outlines the strategic plan to evolve **Trader's Edge** from a basic journaling tool into an indispensable, professional-grade trading companion.

---

## 🛠 Phase 0: Foundation Polish & Reality Check
*Goal: Fix the vulnerabilities and logic gaps in the existing "completed" features before adding new ones.*

- [ ] **Accurate P/L Calculation**:
    - **Current Weakness**: P/L calculations only measure the raw price delta (Exit - Entry). It completely ignores contract size/leverage, meaning standard "Net P/L" does not represent monetary values.
    - **Fix**: Introduce a `positionSize` / `quantity` parameter to map to real-world monetary returns.
- [ ] **Timestamp Validity**:
    - **Current Weakness**: Trade data relies exclusively on the database `createdAt` timestamp, meaning manually logged past trades will skew the charts into the current day.
    - **Fix**: Add `executedAt` and `closedAt` date-time fields to allow realistic historical entry.
- [ ] **7-Day Market Support**:
    - **Current Weakness**: The API and Dashboard explicitly filter out weekends (`['Mon', 'Tue', 'Wed', 'Thu', 'Fri']`), which completely breaks data tracking for Crypto and Synthetic Indices traders.
    - **Fix**: Upgrade the charting logic to either dynamically switch between 5 and 7 days, or simply support 7-day visualizations natively.
- [ ] **State & Number Types**:
    - **Current Weakness**: `TradesService.getStats` returns calculations like `avgWin` and `avgLoss` as strings to frontend (`.toFixed()`), which puts unnecessary strain on chart components that expect strict float values. `status` parameter exists but doesn't handle partial closures.
- [ ] **Authentication Security & UX**:
    - **Current Weakness**: 
      1. **Missing Route Protection**: The frontend has no `middleware.ts` or route guards, meaning unauthenticated users can access `/dashboard`, causing the UI to break when API calls fail with 401s.
      2. **Token Leakage**: The API successfully sets an `httpOnly` cookie but then defeats its purpose by also returning the raw token in the JSON response payload.
      3. **No Session Renewal**: JWTs are hard-set to expire with no Refresh Token strategy, meaning users will experience abrupt sudden logouts and failed API calls without an automatic token renewal fallback.
    - **Fix**: Implement Next.js `middleware.ts` to gracefully redirect unauthenticated users, remove the raw token from the JSON API response in `auth.controller.ts`, and set up a refresh-token rotation pipeline.

---

## 🏔 Phase 1: Data Rigor & Core Journaling (Foundation)
*Goal: Move from "Logging" to "Deep Recording"*

- [ ] **Advanced Mathematical Modeling**:
    - **Position Size**: Add `units` or `lot_size` to the Trade model.
    - **Financial Context**: Introduce `commission`, `fees`, and `slippage` fields for accurate Net P/L.
    - **Risk/Reward Tracking**: Automatic calculation of Planned vs. Realized R:R.
- [ ] **Strategy Tagging**:
    - Allow users to create and tag trades with specific **Strategies** (e.g., "SMC Sweep", "ICT Silver Bullet", "Trend Breakout").
    - Enable performance analysis *by strategy* to see what's actually working.
- [ ] **Trade States**:
    - Support for `Pending`, `Active (Partial Exit)`, and `Closed` states.
    - Ability to log "scaled-out" exits (multiple TP levels).

---

## 📊 Phase 2: Advanced Visual Analytics (The "Edges")
*Goal: Turn data into actionable visual wisdom*

- [ ] **Equity Curve Development**:
    - A line chart showing account growth over time, allowing traders to see their drawdown periods and recovery curves.
    - Support for multiple "Accounts" (e.g., Prop Firm Account vs. Personal Account).
- [ ] **Temporal Heatmaps**:
    - Win/Loss distribution by **Hour of Day** and **Session** (London, New York, Tokyo).
    - "Best Performing Days" matrix to identify when the trader should be more aggressive or more conservative.
- [ ] **Psychological Correlation**:
    - Dynamic charts correlating specific emotions (e.g., "Fear") with actual P/L outcomes to identify high-risk psychological states.

---

## 🤖 Phase 3: AI Evolution (The Coaching Edge)
*Goal: Transform AI from a "Summary" tool to a "Proactive Coach"*

- [ ] **Multi-Modal AI (OCR)**:
    - **Screenshot Analysis**: Users upload a chart screenshot; AI identifies trendlines, support/resistance, and confirms if the entry follows the logged strategy.
- [ ] **The "Pre-Trade" Filter**:
    - A module where a trader enters their *planned* trade before execution. The AI reviews the plan for emotional triggers (revenge trading detection) and confirms R:R logic.
- [ ] **Contextual Intelligence**:
    - Integrate light-weight market sentiment or news event data (CPI, FOMC) to tell the AI *why* the market moved that way during the trade.

---

## 🏗 Phase 4: Automation & Ecosystem (Growth)
*Goal: Reduce manual effort and increase retention*

- [ ] **Bulk Import/Export**:
    - Generic CSV importer for MT4/MT5, TradingView, and ByBit exports.
    - One-click CSV export specifically formatted for tax compliance or social sharing.
- [ ] **Public Trading Profile**:
    - Opt-in "Public Profile" showing verified performance stats (without exposing trade sizes) to help traders build a following or proof of track record.
- [ ] **Interactive Journaling Prompts**:
    - Daily "Post-Market Review" questions generated by AI to force reflection (e.g., "You lost 3 trades in London today; did you follow your stop-loss rule?").

---

## ⚙️ Phase 5: Technical Excellence (Scale)
*Goal: Reliability and premium feel*

- [ ] **Comprehensive Test Suite**:
    - Unit tests for P/L calculations and integration tests for AI prompt handling.
- [ ] **Theme Engine**:
    - Full Support for multiple high-aesthetic themes (e.g., "Midnight Tokyo", "Cyberpunk", "Classic White").
- [ ] **Notifications**:
    - Email/Push digests of the "AI Weekly Review" to keep the user engaged.

---

### 📈 Value Proposition Increase
By implementing this plan, **Trader's Edge** moves from being a simple data-entry app to a **full-scale performance optimization platform**, justifying a premium subscription model or a higher valuation as a professional tool.
