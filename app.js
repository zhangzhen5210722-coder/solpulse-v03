const LEGACY_TOKEN_PROGRAM_ID = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
const TOKEN_2022_PROGRAM_ID = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
const BASE_FEE_LAMPORTS = 5000;
const RENT_PER_SPL_ACCOUNT_SOL = 0.00203928;
const RENT_PER_2022_ACCOUNT_SOL = 0.0021576;
const LAMPORTS_PER_SOL = 1_000_000_000;

const KNOWN_PROGRAMS = {
  "11111111111111111111111111111111": "System Program",
  ComputeBudget111111111111111111111111111111: "Compute Budget Program",
  TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA: "Legacy SPL Token",
  TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb: "Token-2022 Extensions",
  ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL: "Associated Token Program",
  Vote111111111111111111111111111111111111111: "Solana Vote Program",
  MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr: "SPL Memo v2",
};

const state = {
  percentiles: { min: 0, p50: 0, p75: 0, p90: 0, max: 0 },
  lastRentAudit: null,
  lastCuSnippet: "",
};

const els = {
  rpcPreset: document.getElementById("rpcPreset"),
  customRpcInput: document.getElementById("customRpcInput"),
  rpcStatusPill: document.getElementById("rpcStatusPill"),
  rpcStatusText: document.getElementById("rpcStatusText"),
  runBenchmarkBtn: document.getElementById("runBenchmarkBtn"),
  runLanternDiffBtn: document.getElementById("runLanternDiffBtn"),
  compareRpcBtn: document.getElementById("compareRpcBtn"),
  rpcAlert: document.getElementById("rpcAlert"),
  metricLatency: document.getElementById("metricLatency"),
  metricLatencySub: document.getElementById("metricLatencySub"),
  metricSlot: document.getElementById("metricSlot"),
  metricHeightSub: document.getElementById("metricHeightSub"),
  metricVersion: document.getElementById("metricVersion"),
  metricSamplesSub: document.getElementById("metricSamplesSub"),
  metricP75: document.getElementById("metricP75"),
  metricP75Sub: document.getElementById("metricP75Sub"),
  lanternDiffCard: document.getElementById("lanternDiffCard"),
  diffEndpointA: document.getElementById("diffEndpointA"),
  diffEndpointB: document.getElementById("diffEndpointB"),
  refBaselineToggle: document.getElementById("refBaselineToggle"),
  copyLanternCmdBtn: document.getElementById("copyLanternCmdBtn"),
  jitterChip: document.getElementById("jitterChip"),
  jitterWrap: document.getElementById("jitterWrap"),
  feeBars: document.getElementById("feeBars"),
  cuPreset: document.getElementById("cuPreset"),
  tierSelect: document.getElementById("tierSelect"),
  estSolCost: document.getElementById("estSolCost"),
  estPriorityLamports: document.getElementById("estPriorityLamports"),
  compareCard: document.getElementById("compareCard"),
  compareBody: document.getElementById("compareBody"),
  walletAddressInput: document.getElementById("walletAddressInput"),
  scanRentBtn: document.getElementById("scanRentBtn"),
  exportRentBtn: document.getElementById("exportRentBtn"),
  rentAlert: document.getElementById("rentAlert"),
  rentSolBalance: document.getElementById("rentSolBalance"),
  rentEmptyAccounts: document.getElementById("rentEmptyAccounts"),
  rentProgramSplit: document.getElementById("rentProgramSplit"),
  rentBlockedAccounts: document.getElementById("rentBlockedAccounts"),
  rentBlockedSub: document.getElementById("rentBlockedSub"),
  rentReclaimable: document.getElementById("rentReclaimable"),
  rentLockedByFeeSub: document.getElementById("rentLockedByFeeSub"),
  rentModeChip: document.getElementById("rentModeChip"),
  rentTableBody: document.getElementById("rentTableBody"),
  mintCard: document.getElementById("mintCard"),
  mintAddressInput: document.getElementById("mintAddressInput"),
  inspectMintBtn: document.getElementById("inspectMintBtn"),
  loadPyusdBtn: document.getElementById("loadPyusdBtn"),
  loadUsdcDevnetBtn: document.getElementById("loadUsdcDevnetBtn"),
  mintStatusChip: document.getElementById("mintStatusChip"),
  mintResultBox: document.getElementById("mintResultBox"),
  probeBlockhashBtn: document.getElementById("probeBlockhashBtn"),
  blockhashCard: document.getElementById("blockhashCard"),
  bhChip: document.getElementById("bhChip"),
  bhHashVal: document.getElementById("bhHashVal"),
  bhHeightVal: document.getElementById("bhHeightVal"),
  bhValidVal: document.getElementById("bhValidVal"),
  bhTtlVal: document.getElementById("bhTtlVal"),
  txSigInput: document.getElementById("txSigInput"),
  decodeTxBtn: document.getElementById("decodeTxBtn"),
  fetchLatestTxBtn: document.getElementById("fetchLatestTxBtn"),
  txAlert: document.getElementById("txAlert"),
  txStatusVal: document.getElementById("txStatusVal"),
  txSlotSub: document.getElementById("txSlotSub"),
  txCuVal: document.getElementById("txCuVal"),
  txCuSub: document.getElementById("txCuSub"),
  txFeeVal: document.getElementById("txFeeVal"),
  txFeeSplitSub: document.getElementById("txFeeSplitSub"),
  txVerdictVal: document.getElementById("txVerdictVal"),
  txEffSub: document.getElementById("txEffSub"),
  txProgCount: document.getElementById("txProgCount"),
  txProgramList: document.getElementById("txProgramList"),
  copyCuSnippetBtn: document.getElementById("copyCuSnippetBtn"),
  cuSnippetBox: document.getElementById("cuSnippetBox"),
  txLogsBox: document.getElementById("txLogsBox"),
  startDemoBtn: document.getElementById("startDemoBtn"),
  demoOverlay: document.getElementById("demoOverlay"),
  demoStepBadge: document.getElementById("demoStepBadge"),
  demoSubtitleText: document.getElementById("demoSubtitleText"),
  demoProgressFill: document.getElementById("demoProgressFill"),
  demoPrevBtn: document.getElementById("demoPrevBtn"),
  demoPauseBtn: document.getElementById("demoPauseBtn"),
  demoNextBtn: document.getElementById("demoNextBtn"),
  demoStopBtn: document.getElementById("demoStopBtn"),
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getRpcUrl() {
  if (els.rpcPreset.value === "custom") {
    return els.customRpcInput.value.trim();
  }
  return els.rpcPreset.value;
}

function setStatus(kind, label) {
  els.rpcStatusPill.className = `status-pill status-${kind}`;
  els.rpcStatusText.textContent = label;
}

function showAlert(el, message, isError = false) {
  if (!message) {
    el.classList.add("hidden");
    el.textContent = "";
    return;
  }
  el.textContent = message;
  el.classList.remove("hidden");
  el.classList.toggle("alert-error", isError);
}

async function solanaRpc(url, method, params = [], timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const start = performance.now();
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      signal: controller.signal,
    });
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    if (res.status === 429) {
      throw new Error(`HTTP 429 rate-limited by ${url}. Switch to Devnet or a local Lantern RPC.`);
    }
    if (!res.ok) {
      throw new Error(`RPC HTTP ${res.status} from ${url}`);
    }
    const data = await res.json();
    if (data.error) {
      throw new Error(`RPC error (${data.error.code}): ${data.error.message}`);
    }
    return { result: data.result, latencyMs };
  } finally {
    clearTimeout(timer);
  }
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[idx];
}

function computeFeeStats(samples) {
  const fees = (samples || [])
    .map((s) => Number(s.prioritizationFee || 0))
    .filter((n) => Number.isFinite(n) && n >= 0)
    .sort((a, b) => a - b);

  if (!fees.length) {
    return { min: 0, p50: 0, p75: 0, p90: 0, max: 0, count: 0 };
  }
  return {
    min: fees[0],
    p50: percentile(fees, 50),
    p75: percentile(fees, 75),
    p90: percentile(fees, 90),
    max: fees[fees.length - 1],
    count: fees.length,
  };
}

function renderFeeBars(stats) {
  const rows = [
    { label: "Min", value: stats.min },
    { label: "P50 Med", value: stats.p50 },
    { label: "P75 Rec", value: stats.p75 },
    { label: "P90 Fast", value: stats.p90 },
    { label: "Max", value: stats.max },
  ];
  const maxVal = Math.max(stats.max, 1);

  els.feeBars.innerHTML = rows
    .map((r) => {
      const pct = r.value === 0 ? 4 : Math.max(6, Math.round((r.value / maxVal) * 100));
      return `
        <div class="bar-row">
          <span class="muted">${r.label}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <span class="bar-val">${r.value.toLocaleString()}</span>
        </div>
      `;
    })
    .join("");
}

function updateFeeCalculator() {
  const cu = Number(els.cuPreset.value);
  const tier = els.tierSelect.value;
  const microLamports = state.percentiles[tier] || 0;
  const priorityLamports = Math.ceil((cu * microLamports) / 1_000_000);
  const totalLamports = BASE_FEE_LAMPORTS + priorityLamports;
  const totalSol = totalLamports / LAMPORTS_PER_SOL;

  els.estSolCost.textContent = `${totalSol.toFixed(9)} SOL`;
  els.estPriorityLamports.textContent = `+${priorityLamports.toLocaleString()} lamports`;
}

async function runBenchmark() {
  const url = getRpcUrl();
  if (!url) {
    showAlert(els.rpcAlert, "Please enter a valid RPC URL.", true);
    return;
  }

  showAlert(els.rpcAlert, "");
  setStatus("busy", "Benchmarking...");
  els.runBenchmarkBtn.disabled = true;

  try {
    const [verRes, slotRes, heightRes, feeRes] = await Promise.all([
      solanaRpc(url, "getVersion"),
      solanaRpc(url, "getSlot"),
      solanaRpc(url, "getBlockHeight"),
      solanaRpc(url, "getRecentPrioritizationFees", []),
    ]);

    const avgLatency = Math.round(
      (verRes.latencyMs + slotRes.latencyMs + heightRes.latencyMs + feeRes.latencyMs) / 4
    );
    const stats = computeFeeStats(feeRes.result);
    state.percentiles = stats;

    els.metricLatency.textContent = `${avgLatency} ms`;
    els.metricLatencySub.textContent = `getSlot: ${slotRes.latencyMs} ms · fees: ${feeRes.latencyMs} ms`;
    els.metricSlot.textContent = Number(slotRes.result).toLocaleString();
    els.metricHeightSub.textContent = `Block height: ${Number(heightRes.result).toLocaleString()}`;
    els.metricVersion.textContent = verRes.result["solana-core"] || "Unknown";
    els.metricSamplesSub.textContent = `Fee samples: ${stats.count} recent slots`;
    els.metricP75.textContent = stats.p75.toLocaleString();
    els.metricP75Sub.textContent = `microLamports / CU (P90: ${stats.p90.toLocaleString()})`;

    renderFeeBars(stats);
    updateFeeCalculator();
    setStatus("ok", `Live · ${avgLatency} ms`);
  } catch (err) {
    setStatus("err", "RPC Error");
    showAlert(els.rpcAlert, err.message || "Failed to query Solana RPC.", true);
  } finally {
    els.runBenchmarkBtn.disabled = false;
  }
}

function renderDualDiffChart({ labelA, seriesA, labelB, seriesB, isBReference, slotDiffText }) {
  const avgA = Math.round(seriesA.reduce((a, b) => a + b, 0) / seriesA.length);
  const jitterA = Math.max(...seriesA) - Math.min(...seriesA);
  const avgB = seriesB.length ? Math.round(seriesB.reduce((a, b) => a + b, 0) / seriesB.length) : null;
  const jitterB = seriesB.length ? Math.max(...seriesB) - Math.min(...seriesB) : null;
  const speedup = avgB && avgB > 0 ? (avgA / avgB).toFixed(1) : "—";

  const allVals = [...seriesA, ...seriesB];
  const minVal = 0;
  const maxVal = Math.max(...allVals, 40);
  const w = 680;
  const h = 135;
  const padX = 42;
  const padY = 22;

  const mapPts = (arr) =>
    arr.map((ms, idx) => {
      const x = padX + (idx / Math.max(arr.length - 1, 1)) * (w - padX * 2);
      const y = h - padY - ((ms - minVal) / Math.max(maxVal - minVal, 1)) * (h - padY * 2);
      return { x, y, ms };
    });

  const ptsA = mapPts(seriesA);
  const ptsB = seriesB.length ? mapPts(seriesB) : [];

  const lineA = ptsA.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const lineB = ptsB.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  const dotsA = ptsA
    .map(
      (p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#c084fc" stroke="#070b14" stroke-width="2" />
      <text x="${p.x.toFixed(1)}" y="${Math.max(13, p.y - 9).toFixed(1)}" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-family="monospace">${p.ms}ms</text>
    `
    )
    .join("");

  const dotsB = ptsB
    .map(
      (p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#14f195" stroke="#070b14" stroke-width="2" />
      <text x="${p.x.toFixed(1)}" y="${Math.min(h - 5, p.y + 15).toFixed(1)}" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-family="monospace">${p.ms}ms</text>
    `
    )
    .join("");

  els.jitterChip.textContent = isBReference
    ? `Public live (${avgA}ms) vs Local Ref (~${avgB}ms)`
    : `Live Diff · ${speedup}x speedup`;

  els.jitterWrap.innerHTML = `
    <div class="jitter-metrics">
      <div class="jitter-box"><span>Endpoint A Avg / Jitter</span><strong style="color:#c084fc">${avgA} ms / ±${jitterA} ms</strong></div>
      <div class="jitter-box"><span>Endpoint B Avg / Jitter</span><strong style="color:#14f195">${avgB !== null ? `${avgB} ms / ±${jitterB} ms` : "Offline"}</strong></div>
      <div class="jitter-box"><span>Latency Speedup</span><strong style="color:#38bdf8">${speedup}x faster</strong></div>
      <div class="jitter-box"><span>Slot / Sync Note</span><strong style="font-size:0.86rem;color:#fbbf24">${escapeHtml(slotDiffText)}</strong></div>
    </div>
    <svg class="sparkline-svg" style="height:135px" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="Head-to-head RPC latency comparison">
      <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(148,163,184,0.2)" stroke-width="1" />
      <polyline fill="none" stroke="#c084fc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${lineA}" />
      ${ptsB.length ? `<polyline fill="none" stroke="#14f195" stroke-width="3" ${isBReference ? 'stroke-dasharray="7 5"' : ""} stroke-linecap="round" stroke-linejoin="round" points="${lineB}" />` : ""}
      ${dotsA}
      ${dotsB}
    </svg>
    <div class="diff-legend">
      <span><span class="legend-dot" style="background:#c084fc"></span>${escapeHtml(labelA)} (Live 5x probes)</span>
      <span><span class="legend-dot" style="background:#14f195"></span>${escapeHtml(labelB)}${isBReference ? " (Reference Localhost Baseline — start Lantern locally on :8899 for live probes)" : " (Live 5x probes)"}</span>
    </div>
  `;
}

async function runLanternDiff() {
  const urlA = els.diffEndpointA.value;
  const urlB = els.diffEndpointB.value;
  const labelA = els.diffEndpointA.options[els.diffEndpointA.selectedIndex].text;
  const labelB = els.diffEndpointB.options[els.diffEndpointB.selectedIndex].text;

  els.runLanternDiffBtn.disabled = true;
  els.jitterChip.textContent = "Probing A & B (5x)...";
  showAlert(els.rpcAlert, "");

  try {
    const seriesA = [];
    let lastSlotA = 0;
    for (let i = 0; i < 5; i++) {
      const res = await solanaRpc(urlA, "getSlot");
      seriesA.push(res.latencyMs);
      lastSlotA = Number(res.result || 0);
      els.jitterChip.textContent = `A probe ${i + 1}/5 (${res.latencyMs}ms)`;
    }

    let seriesB = [];
    let lastSlotB = 0;
    let isBReference = false;
    let slotDiffText = "";

    try {
      for (let i = 0; i < 5; i++) {
        const res = await solanaRpc(urlB, "getSlot", [], 1800);
        seriesB.push(res.latencyMs);
        lastSlotB = Number(res.result || 0);
        els.jitterChip.textContent = `B probe ${i + 1}/5 (${res.latencyMs}ms)`;
      }
      const delta = Math.abs(lastSlotA - lastSlotB);
      slotDiffText = urlA === urlB ? "Same cluster" : `Slot Δ: ${delta.toLocaleString()}`;
    } catch {
      if (urlB.includes("127.0.0.1") && els.refBaselineToggle.checked) {
        seriesB = [3, 4, 2, 3, 4];
        isBReference = true;
        slotDiffText = "Local :8899 offline → Ref overlay";
      } else {
        seriesB = [];
        slotDiffText = "Endpoint B unreachable";
      }
    }

    renderDualDiffChart({ labelA, seriesA, labelB, seriesB, isBReference, slotDiffText });
  } catch (err) {
    els.jitterChip.textContent = "Diff failed";
    showAlert(els.rpcAlert, err.message, true);
  } finally {
    els.runLanternDiffBtn.disabled = false;
  }
}

async function compareRpcs() {
  const targets = [
    { name: "Solana Devnet (Public)", url: "https://api.devnet.solana.com" },
    { name: "Solana Mainnet-Beta (Public)", url: "https://api.mainnet-beta.solana.com" },
    { name: "Local / Lantern RPC (127.0.0.1:8899)", url: "http://127.0.0.1:8899" },
  ];

  els.compareCard.classList.remove("hidden");
  els.compareBody.innerHTML = `<tr><td colspan="5" class="empty-cell">Probing endpoints in parallel...</td></tr>`;
  els.compareRpcBtn.disabled = true;

  const rows = await Promise.all(
    targets.map(async (t) => {
      try {
        const [slotRes, feeRes] = await Promise.all([
          solanaRpc(t.url, "getSlot", [], 3000),
          solanaRpc(t.url, "getRecentPrioritizationFees", [], 3000),
        ]);
        const stats = computeFeeStats(feeRes.result);
        return `
          <tr>
            <td><strong>${escapeHtml(t.name)}</strong><div class="muted small mono">${escapeHtml(t.url)}</div></td>
            <td style="color:#14f195">Online</td>
            <td class="mono">${slotRes.latencyMs} ms</td>
            <td class="mono">${Number(slotRes.result).toLocaleString()}</td>
            <td class="mono">${stats.p75.toLocaleString()} µL/CU</td>
          </tr>
        `;
      } catch (err) {
        const shortErr = escapeHtml(
          t.url.includes("127.0.0.1")
            ? "Not running locally (start Lantern / solana-test-validator)"
            : err.message.slice(0, 72)
        );
        return `
          <tr>
            <td><strong>${escapeHtml(t.name)}</strong><div class="muted small mono">${escapeHtml(t.url)}</div></td>
            <td style="color:#fbbf24">Offline / Limited</td>
            <td class="mono">—</td>
            <td class="mono">—</td>
            <td class="muted small">${shortErr}</td>
          </tr>
        `;
      }
    })
  );

  els.compareBody.innerHTML = rows.join("");
  els.compareRpcBtn.disabled = false;
}

function isLikelySolanaAddress(addr) {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr);
}

function shortAddr(addr) {
  if (!addr || addr.length < 12) return addr || "—";
  return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
}

function parseToken2022AccountExtensions(info) {
  const rawExts = Array.isArray(info?.extensions) ? info.extensions : [];
  const names = [];
  let withheldAmount = 0;

  for (const ext of rawExts) {
    const name = ext?.extension || "unknown";
    names.push(name);
    if (name === "transferFeeAmount") {
      const raw = Number(ext?.state?.withheldAmount || 0);
      if (Number.isFinite(raw) && raw > 0) withheldAmount = raw;
    }
  }
  return {
    extensions: names,
    withheldAmount,
    closeBlocked: withheldAmount > 0,
  };
}

function renderRentResults({ address, solBalance, total, active, emptyList, modeLabel }) {
  const closableList = emptyList.filter((x) => !x.closeBlocked);
  const blockedList = emptyList.filter((x) => x.closeBlocked);
  const reclaimSol = closableList.reduce((acc, item) => acc + item.rentSol, 0);
  const blockedSol = blockedList.reduce((acc, item) => acc + item.rentSol, 0);
  const splCount = emptyList.filter((x) => x.program === "SPL").length;
  const t22Count = emptyList.filter((x) => x.program === "Token-2022").length;

  state.lastRentAudit = {
    version: "v0.3",
    auditedAt: new Date().toISOString(),
    address,
    mode: modeLabel,
    solBalance,
    totalTokenAccounts: total,
    activeTokenAccounts: active,
    emptyAccounts: emptyList.length,
    closableCount: closableList.length,
    withheldFeeBlockedCount: blockedList.length,
    emptySplCount: splCount,
    emptyToken2022Count: t22Count,
    immediatelyReclaimableSol: Number(reclaimSol.toFixed(6)),
    blockedByWithheldFeeSol: Number(blockedSol.toFixed(6)),
    accounts: emptyList,
  };
  els.exportRentBtn.disabled = false;

  els.rentSolBalance.textContent = `${solBalance.toFixed(4)} SOL`;
  els.rentEmptyAccounts.textContent = `${closableList.length} / ${emptyList.length}`;
  els.rentProgramSplit.textContent = `SPL: ${splCount} · Token-2022: ${t22Count}`;
  els.rentBlockedAccounts.textContent = blockedList.length.toLocaleString();
  els.rentBlockedSub.textContent = blockedList.length
    ? `${blockedSol.toFixed(6)} SOL locked until harvest`
    : "0 accounts blocked by withheld fees";
  els.rentReclaimable.textContent = `${reclaimSol.toFixed(6)} SOL`;
  els.rentLockedByFeeSub.textContent = blockedList.length
    ? `Excludes ${blockedList.length} withheld-fee blocker(s)`
    : "100% safe to close right now";
  els.rentModeChip.textContent = modeLabel;

  if (!emptyList.length) {
    els.rentTableBody.innerHTML = `<tr><td colspan="5" class="empty-cell">No empty SPL or Token-2022 accounts found — zero trapped rent!</td></tr>`;
    return;
  }

  els.rentTableBody.innerHTML = emptyList
    .slice(0, 25)
    .map((item) => {
      const is2022 = item.program === "Token-2022";
      const badgeClass = is2022 ? "prog-2022" : "prog-spl";

      let extHtml = `<span class="ext-badge ext-ok">Safe to Close</span>`;
      let actionCmd = is2022
        ? `spl-token close --program-2022 --address ${item.pubkey}`
        : `spl-token close --address ${item.pubkey}`;
      let btnLabel = is2022 ? "Copy --program-2022 CLI" : "Copy SPL CLI";

      if (item.closeBlocked) {
        extHtml = `<span class="ext-badge ext-block">⚠ Blocked: ${item.withheldAmount.toLocaleString()} withheld</span>`;
        actionCmd = `# Harvest withheld fees first before closing:\nspl-token withdraw-withheld-tokens --program-2022 ${item.mint} ${item.pubkey}`;
        btnLabel = "Copy Harvest Warning CLI";
      }
      if (item.extensions && item.extensions.length) {
        extHtml += item.extensions
          .slice(0, 2)
          .map((ex) => `<span class="ext-badge ext-info">${escapeHtml(ex)}</span>`)
          .join("");
      }

      return `
        <tr>
          <td><span class="prog-badge ${badgeClass}">${escapeHtml(item.program)}</span></td>
          <td class="mono" title="${escapeHtml(item.pubkey)}">${escapeHtml(shortAddr(item.pubkey))}<div class="muted small">Mint: ${escapeHtml(shortAddr(item.mint))}</div></td>
          <td>${extHtml}</td>
          <td class="mono" style="color:${item.closeBlocked ? "#fbbf24" : "#14f195"}">${item.rentSol.toFixed(6)} SOL</td>
          <td>
            <button class="pill-btn copy-cmd-btn" data-cmd="${escapeHtml(actionCmd)}" type="button">
              ${btnLabel}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");

  els.rentTableBody.querySelectorAll(".copy-cmd-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.cmd);
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1400);
      } catch {
        btn.textContent = "Copy failed";
      }
    });
  });
}

function loadSampleAuditPreview() {
  showAlert(
    els.rentAlert,
    "Loaded v0.3 Extension-Aware Preview: 2 Token-2022 accounts carry non-zero withheld transfer fees and are automatically flagged as Close-Blocked so spl-token close won't fail.",
    false
  );
  renderRentResults({
    address: "SampleToken2022WithheldFeeAudit",
    solBalance: 1.842,
    total: 14,
    active: 6,
    modeLabel: "v0.3 Withheld-Fee Preview",
    emptyList: [
      {
        program: "Token-2022",
        pubkey: "22xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosg22",
        mint: "BerN5z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB26322",
        rentSol: RENT_PER_2022_ACCOUNT_SOL,
        extensions: ["transferFeeAmount", "immutableOwner"],
        withheldAmount: 145000,
        closeBlocked: true,
      },
      {
        program: "Token-2022",
        pubkey: "9vMJfxuKxXBoEa7rM12mYLMwTacLMLDJqHozw96WQL22",
        mint: "HeLp6NuQkmYB4pYWo2zYs22mESHXPQYzXbB8n4V98jwC",
        rentSol: RENT_PER_2022_ACCOUNT_SOL,
        extensions: ["transferFeeAmount", "memoTransfer"],
        withheldAmount: 32000,
        closeBlocked: true,
      },
      {
        program: "Token-2022",
        pubkey: "6k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX22",
        mint: "2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo",
        rentSol: RENT_PER_2022_ACCOUNT_SOL,
        extensions: ["immutableOwner", "cpiGuard"],
        withheldAmount: 0,
        closeBlocked: false,
      },
      {
        program: "SPL",
        pubkey: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
        mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
        rentSol: RENT_PER_SPL_ACCOUNT_SOL,
        extensions: [],
        withheldAmount: 0,
        closeBlocked: false,
      },
      {
        program: "SPL",
        pubkey: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R",
        mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",
        rentSol: RENT_PER_SPL_ACCOUNT_SOL,
        extensions: [],
        withheldAmount: 0,
        closeBlocked: false,
      },
      {
        program: "SPL",
        pubkey: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
        mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
        rentSol: RENT_PER_SPL_ACCOUNT_SOL,
        extensions: [],
        withheldAmount: 0,
        closeBlocked: false,
      },
      {
        program: "SPL",
        pubkey: "HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3",
        mint: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
        rentSol: RENT_PER_SPL_ACCOUNT_SOL,
        extensions: [],
        withheldAmount: 0,
        closeBlocked: false,
      },
      {
        program: "SPL",
        pubkey: "orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE",
        mint: "mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So",
        rentSol: RENT_PER_SPL_ACCOUNT_SOL,
        extensions: [],
        withheldAmount: 0,
        closeBlocked: false,
      },
    ],
  });
}

async function scanRent() {
  const addr = els.walletAddressInput.value.trim();
  if (!isLikelySolanaAddress(addr)) {
    showAlert(els.rentAlert, "Please enter a valid Base58 Solana public address (32–44 characters).", true);
    return;
  }

  const url = getRpcUrl();
  showAlert(els.rentAlert, "");
  setStatus("busy", "Scanning SPL + Token-2022...");
  els.scanRentBtn.disabled = true;

  try {
    const [balRes, splRes, t22Res] = await Promise.all([
      solanaRpc(url, "getBalance", [addr]),
      solanaRpc(url, "getTokenAccountsByOwner", [
        addr,
        { programId: LEGACY_TOKEN_PROGRAM_ID },
        { encoding: "jsonParsed" },
      ]),
      solanaRpc(url, "getTokenAccountsByOwner", [
        addr,
        { programId: TOKEN_2022_PROGRAM_ID },
        { encoding: "jsonParsed" },
      ]),
    ]);

    const solBalance = Number(balRes.result?.value || 0) / LAMPORTS_PER_SOL;
    const tagged = [
      ...(splRes.result?.value || []).map((a) => ({ acc: a, program: "SPL" })),
      ...(t22Res.result?.value || []).map((a) => ({ acc: a, program: "Token-2022" })),
    ];

    const emptyList = [];
    let activeCount = 0;

    for (const { acc, program } of tagged) {
      const info = acc.account?.data?.parsed?.info;
      const amount = Number(info?.tokenAmount?.uiAmount || 0);
      if (amount === 0) {
        const fallbackRent = program === "Token-2022" ? RENT_PER_2022_ACCOUNT_SOL : RENT_PER_SPL_ACCOUNT_SOL;
        const rentSol = Number(acc.account?.lamports || 0) / LAMPORTS_PER_SOL || fallbackRent;
        const extMeta = program === "Token-2022"
          ? parseToken2022AccountExtensions(info)
          : { extensions: [], withheldAmount: 0, closeBlocked: false };
        emptyList.push({
          program,
          pubkey: acc.pubkey,
          mint: info?.mint || "Unknown",
          rentSol,
          ...extMeta,
        });
      } else {
        activeCount++;
      }
    }

    const totalMs = Math.max(splRes.latencyMs, t22Res.latencyMs);
    renderRentResults({
      address: addr,
      solBalance,
      total: tagged.length,
      active: activeCount,
      emptyList,
      modeLabel: `Live Dual RPC (${totalMs} ms)`,
    });
    setStatus("ok", `Dual Scan · ${totalMs} ms`);
  } catch (err) {
    setStatus("err", "Scan Error");
    showAlert(
      els.rentAlert,
      `${err.message} (Tip: Public Mainnet RPC rate-limits heavy token scans — try Devnet, a local RPC, or click "Load v0.3 Withheld-Fee Preview".)`,
      true
    );
  } finally {
    els.scanRentBtn.disabled = false;
  }
}

async function inspectMint(mintOverride, rpcOverride) {
  const mint = (mintOverride || els.mintAddressInput.value).trim();
  if (!isLikelySolanaAddress(mint)) {
    els.mintResultBox.innerHTML = `<div class="empty-state" style="color:#fecaca">Enter a valid Base58 Solana mint address.</div>`;
    return;
  }
  const url = rpcOverride || getRpcUrl();
  els.mintStatusChip.textContent = "Probing mint...";
  els.inspectMintBtn.disabled = true;
  try {
    const res = await solanaRpc(url, "getAccountInfo", [mint, { encoding: "jsonParsed" }]);
    const val = res.result?.value;
    if (!val) {
      throw new Error("Mint account not found on selected cluster.");
    }
    const owner = val.owner || "Unknown";
    const is2022 = owner === TOKEN_2022_PROGRAM_ID;
    const info = val.data?.parsed?.info || {};
    const exts = Array.isArray(info.extensions) ? info.extensions : [];
    const hasTransferFee = exts.some((e) => e.extension === "transferFeeConfig");
    const feeCfg = exts.find((e) => e.extension === "transferFeeConfig")?.state?.newerTransferFee;
    const permDel = exts.find((e) => e.extension === "permanentDelegate")?.state?.delegate || null;
    const tHook = exts.find((e) => e.extension === "transferHook")?.state?.programId || null;
    const confMint = exts.find((e) => e.extension === "confidentialTransferMint")?.state || null;
    const defState = exts.find((e) => e.extension === "defaultAccountState")?.state?.state || null;

    const riskFlags = [];
    if (permDel) riskFlags.push(`CRITICAL Permanent Delegate (${shortAddr(permDel)}): authority can transfer/burn tokens from any holder ATA without owner signature.`);
    if (tHook) riskFlags.push(`CAUTION Transfer Hook (${shortAddr(tHook)}): custom program runs on every transfer and can reject transfers or enforce allowlists.`);
    if (hasTransferFee) riskFlags.push(`WITHHELD-FEE (${feeCfg?.transferFeeBasisPoints ?? "?"} bps): zero-balance ATAs with withheld fees cannot be closed until harvested.`);
    if (confMint) riskFlags.push(`PRIVACY Confidential Transfer enabled${confMint.auditorElgamalPubkey ? " (with auditor key)" : ""}.`);
    if (defState === "frozen") riskFlags.push("FREEZE DefaultAccountState=frozen: new token accounts start frozen until thawed by authority.");

    const riskVerdict = permDel ? "HIGH CUSTODY RISK" : (tHook || hasTransferFee || defState === "frozen" ? "CAUTION / EXTENDED" : "LOW RISK");
    const riskColor = permDel ? "#f87171" : (tHook || hasTransferFee ? "#fbbf24" : "#14f195");

    const extBadges = exts.length
      ? exts
          .map((e) => {
            const cls = e.extension === "transferFeeConfig" || e.extension === "permanentDelegate" || e.extension === "transferHook" ? "ext-block" : "ext-info";
            return `<span class="ext-badge ${cls}">${escapeHtml(e.extension)}</span>`;
          })
          .join("")
      : `<span class="ext-badge ext-ok">Standard Mint (No Extensions)</span>`;

    els.mintStatusChip.textContent = `v0.4 Audit · ${is2022 ? "Token-2022" : "SPL"} · ${res.latencyMs}ms`;
    els.mintResultBox.innerHTML = `
      <div class="mint-grid">
        <div class="jitter-box"><span>Program / Risk Verdict</span><strong style="color:${riskColor}">${is2022 ? "Token-2022" : "Legacy SPL"} · ${riskVerdict}</strong></div>
        <div class="jitter-box"><span>Permanent Delegate</span><strong style="color:${permDel ? "#f87171" : "#14f195"}">${permDel ? shortAddr(permDel) + " (SEIZABLE)" : "None (Safe)"}</strong></div>
        <div class="jitter-box"><span>Transfer Hook / Fee</span><strong style="color:${tHook || hasTransferFee ? "#fbbf24" : "#14f195"}">${tHook ? "Hook " + shortAddr(tHook) : (hasTransferFee ? `${feeCfg?.transferFeeBasisPoints ?? "?"} bps` : "None")}</strong></div>
        <div class="jitter-box"><span>Freeze Authority</span><strong style="font-size:0.86rem">${info.freezeAuthority ? shortAddr(info.freezeAuthority) : "Revoked (None)"}</strong></div>
      </div>
      <div style="margin:6px 0">${extBadges}</div>
      ${riskFlags.length ? `<div class="muted small" style="margin-top:6px;line-height:1.5">${riskFlags.map(f => `• ${escapeHtml(f)}`).join("<br/>")}</div>` : `<div class="muted small" style="margin-top:6px;color:#6ee7b7">• No dangerous Token-2022 transfer-seizure, hook, or withheld-fee extensions detected.</div>`}
    `;
  } catch (err) {
    els.mintStatusChip.textContent = "Lookup Error";
    els.mintResultBox.innerHTML = `<div class="empty-state" style="color:#fde68a">${escapeHtml(err.message)}</div>`;
  } finally {
    els.inspectMintBtn.disabled = false;
  }
}

function exportRentJson() {
  if (!state.lastRentAudit) return;
  const blob = new Blob([JSON.stringify(state.lastRentAudit, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `solpulse-v03-rent-audit-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

async function probeBlockhashTtl() {
  const url = getRpcUrl();
  els.probeBlockhashBtn.disabled = true;
  els.bhChip.textContent = "Probing live blockhash...";
  try {
    const [bhRes, heightRes] = await Promise.all([
      solanaRpc(url, "getLatestBlockhash", [{ commitment: "confirmed" }]),
      solanaRpc(url, "getBlockHeight", [{ commitment: "confirmed" }]),
    ]);
    const bh = bhRes.result?.value?.blockhash || "—";
    const lastValid = Number(bhRes.result?.value?.lastValidBlockHeight || 0);
    const curHeight = Number(heightRes.result || 0);
    const remainingBlocks = Math.max(0, lastValid - curHeight);
    const estSeconds = Math.round(remainingBlocks * 0.4);

    els.bhHashVal.textContent = shortAddr(bh);
    els.bhHashVal.title = bh;
    els.bhHeightVal.textContent = curHeight.toLocaleString();
    els.bhValidVal.textContent = lastValid.toLocaleString();
    els.bhTtlVal.textContent = `${remainingBlocks} blocks (~${estSeconds}s)`;
    els.bhChip.textContent = `Confirmed · ${bhRes.latencyMs} ms`;
  } catch (err) {
    els.bhChip.textContent = "Probe Error";
    showAlert(els.txAlert, err.message, true);
  } finally {
    els.probeBlockhashBtn.disabled = false;
  }
}

function renderDecodedTx(tx, sig, latencyMs) {
  const meta = tx.meta || {};
  const failed = Boolean(meta.err);
  const cu = Number(meta.computeUnitsConsumed || 0);
  const feeLamports = Number(meta.fee || 0);
  const sigCount = Math.max(1, (tx.transaction?.signatures || []).length);
  const baseLamports = sigCount * BASE_FEE_LAMPORTS;
  const priorityLamports = Math.max(0, feeLamports - baseLamports);
  const safeCuLimit = cu > 0 ? Math.max(1500, Math.ceil((cu * 1.15) / 100) * 100) : 200000;
  const savingsPct = cu > 0 && safeCuLimit < 200000 ? Math.round((1 - safeCuLimit / 200000) * 100) : 0;

  els.txStatusVal.textContent = failed ? "Failed" : "Confirmed";
  els.txStatusVal.style.color = failed ? "#f87171" : "#14f195";
  els.txSlotSub.textContent = `Slot ${Number(tx.slot || 0).toLocaleString()} · ${latencyMs} ms`;
  els.txCuVal.textContent = cu ? cu.toLocaleString() : "N/A";
  els.txCuSub.textContent = `Signature: ${shortAddr(sig)}`;
  els.txFeeVal.textContent = `${(feeLamports / LAMPORTS_PER_SOL).toFixed(9)} SOL`;
  els.txFeeSplitSub.textContent = `Base ${baseLamports.toLocaleString()} + Priority ${priorityLamports.toLocaleString()} lamports`;

  els.txVerdictVal.textContent = `${safeCuLimit.toLocaleString()} CU`;
  els.txEffSub.textContent = savingsPct > 0
    ? `Saves ~${savingsPct}% priority fee vs 200k default`
    : `Based on actual CU × 1.15 safety buffer`;

  const p75 = Math.max(1000, state.percentiles.p75 || 1000);
  const snippet = [
    `// Right-sized ComputeBudget (+15% safety buffer from live tx ${shortAddr(sig)})`,
    `ComputeBudgetProgram.setComputeUnitLimit({ units: ${safeCuLimit} }),`,
    `ComputeBudgetProgram.setComputeUnitPrice({ microLamports: ${p75} }), // live P75`,
  ].join("\n");
  state.lastCuSnippet = snippet;
  els.cuSnippetBox.textContent = snippet;
  els.copyCuSnippetBtn.disabled = false;

  const instructions = tx.transaction?.message?.instructions || [];
  const progIds = [...new Set(instructions.map((ix) => ix.programId).filter(Boolean))];
  els.txProgCount.textContent = `${progIds.length} program${progIds.length === 1 ? "" : "s"}`;

  els.txProgramList.innerHTML = progIds.length
    ? progIds
        .map((id) => {
          const label = KNOWN_PROGRAMS[id] ? ` (${KNOWN_PROGRAMS[id]})` : "";
          return `<li>${escapeHtml(id)}<span class="muted">${escapeHtml(label)}</span></li>`;
        })
        .join("")
    : `<li class="muted">No top-level program IDs parsed.</li>`;

  const logs = meta.logMessages || [];
  els.txLogsBox.textContent = logs.length ? logs.slice(0, 18).join("\n") : "No log messages returned for this transaction.";
}

async function decodeTransaction(signatureOverride) {
  const sig = (signatureOverride || els.txSigInput.value).trim();
  if (sig.length < 40) {
    showAlert(els.txAlert, "Please enter a valid Solana transaction signature (or click 'Fetch Live Devnet Tx').", true);
    return;
  }

  const url = getRpcUrl();
  showAlert(els.txAlert, "");
  setStatus("busy", "Decoding Tx...");
  els.decodeTxBtn.disabled = true;

  try {
    const res = await solanaRpc(url, "getTransaction", [
      sig,
      { encoding: "jsonParsed", maxSupportedTransactionVersion: 0 },
    ]);
    if (!res.result) {
      throw new Error("Transaction not found on the selected RPC network. Check whether it belongs to Devnet or Mainnet.");
    }
    renderDecodedTx(res.result, sig, res.latencyMs);
    setStatus("ok", `Decoded · ${res.latencyMs} ms`);
  } catch (err) {
    setStatus("err", "Decode Error");
    showAlert(els.txAlert, err.message, true);
  } finally {
    els.decodeTxBtn.disabled = false;
  }
}

async function fetchLatestDevnetTx() {
  const devnetUrl = "https://api.devnet.solana.com";
  els.rpcPreset.value = devnetUrl;
  els.customRpcInput.classList.add("hidden");
  showAlert(els.txAlert, "");
  setStatus("busy", "Fetching live Devnet tx...");
  els.fetchLatestTxBtn.disabled = true;

  try {
    const sigRes = await solanaRpc(devnetUrl, "getSignaturesForAddress", [
      "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr",
      { limit: 3 },
    ]);
    const list = sigRes.result || [];
    if (!list.length) {
      throw new Error("No recent Devnet transactions returned right now — try again in a second.");
    }
    const sig = list[0].signature;
    els.txSigInput.value = sig;
    await decodeTransaction(sig);
  } catch (err) {
    setStatus("err", "Fetch Error");
    showAlert(els.txAlert, err.message, true);
  } finally {
    els.fetchLatestTxBtn.disabled = false;
  }
}

function switchTab(tabName) {
  document.querySelectorAll(".tab").forEach((b) => {
    const isMatch = b.dataset.tab === tabName;
    b.classList.toggle("active", isMatch);
    b.setAttribute("aria-selected", isMatch ? "true" : "false");
  });
  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
}

// Event bindings
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

els.rpcPreset.addEventListener("change", () => {
  els.customRpcInput.classList.toggle("hidden", els.rpcPreset.value !== "custom");
});

els.runBenchmarkBtn.addEventListener("click", runBenchmark);
els.runLanternDiffBtn.addEventListener("click", runLanternDiff);
els.compareRpcBtn.addEventListener("click", compareRpcs);
els.cuPreset.addEventListener("change", updateFeeCalculator);
els.tierSelect.addEventListener("change", updateFeeCalculator);
els.scanRentBtn.addEventListener("click", scanRent);
els.exportRentBtn.addEventListener("click", exportRentJson);
els.inspectMintBtn.addEventListener("click", () => inspectMint());
els.loadPyusdBtn.addEventListener("click", () => {
  els.mintAddressInput.value = "2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo";
  inspectMint("2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo", "https://api.mainnet-beta.solana.com");
});
els.loadUsdcDevnetBtn.addEventListener("click", () => {
  els.mintAddressInput.value = "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU";
  inspectMint("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU", "https://api.devnet.solana.com");
});
els.probeBlockhashBtn.addEventListener("click", probeBlockhashTtl);
els.decodeTxBtn.addEventListener("click", () => decodeTransaction());
els.fetchLatestTxBtn.addEventListener("click", fetchLatestDevnetTx);

els.copyLanternCmdBtn.addEventListener("click", async () => {
  const orig = els.copyLanternCmdBtn.textContent;
  try {
    await navigator.clipboard.writeText("solana-test-validator --rpc-port 8899 # or start local Lantern RPC on :8899");
    els.copyLanternCmdBtn.textContent = "Copied Command!";
    setTimeout(() => (els.copyLanternCmdBtn.textContent = orig), 1500);
  } catch {
    els.copyLanternCmdBtn.textContent = "Copy failed";
  }
});

els.copyCuSnippetBtn.addEventListener("click", async () => {
  if (!state.lastCuSnippet) return;
  const orig = els.copyCuSnippetBtn.textContent;
  try {
    await navigator.clipboard.writeText(state.lastCuSnippet);
    els.copyCuSnippetBtn.textContent = "Copied TS!";
    setTimeout(() => (els.copyCuSnippetBtn.textContent = orig), 1500);
  } catch {
    els.copyCuSnippetBtn.textContent = "Copy failed";
  }
});

document.querySelectorAll(".pill-btn[data-address]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.address === "demo") {
      loadSampleAuditPreview();
      return;
    }
    els.rpcPreset.value = btn.dataset.net;
    els.customRpcInput.classList.add("hidden");
    els.walletAddressInput.value = btn.dataset.address;
    scanRent();
  });
});

// Built-in Auto Demo v0.3 (66s)
const demoSteps = [
  {
    durationMs: 11000,
    subtitle: "Race Update #3 for Winter Challenge: SolPulse v0.3 ships Lantern vs. Public RPC Diff, Token-2022 Withheld-Fee detection & Blockhash TTL!",
    action: () => {
      switchTab("rpc");
      window.scrollTo({ top: 0, behavior: "smooth" });
      runBenchmark();
    },
  },
  {
    durationMs: 12000,
    subtitle: "New #1: Head-to-Head 5x Jitter Diff compares Public Solana RPC directly against local Lantern (:8899) — exposing tail spikes & speedup.",
    action: () => {
      switchTab("rpc");
      runLanternDiff();
      setTimeout(() => els.lanternDiffCard.scrollIntoView({ behavior: "smooth", block: "center" }), 300);
    },
  },
  {
    durationMs: 12000,
    subtitle: "New #2: Token-2022 Withheld-Fee Blocker! Zero-balance Token-2022 accounts FAIL to close if transferFeeAmount.withheldAmount > 0.",
    action: () => {
      switchTab("rent");
      window.scrollTo({ top: 0, behavior: "smooth" });
      loadSampleAuditPreview();
    },
  },
  {
    durationMs: 11000,
    subtitle: "Plus Live Mint Extension Inspector via getAccountInfo — instantly check TransferFeeConfig, PermanentDelegate & FreezeAuthority onchain.",
    action: () => {
      switchTab("rent");
      els.mintAddressInput.value = "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU";
      inspectMint("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU", "https://api.devnet.solana.com");
      setTimeout(() => els.mintCard.scrollIntoView({ behavior: "smooth", block: "center" }), 200);
    },
  },
  {
    durationMs: 11000,
    subtitle: "New #3: Live Blockhash TTL + +15% ComputeBudget snippet generator — stop overpaying priority fees on Solana's default 200k CU limit!",
    action: () => {
      switchTab("tx");
      window.scrollTo({ top: 0, behavior: "smooth" });
      probeBlockhashTtl();
      fetchLatestDevnetTx();
    },
  },
  {
    durationMs: 9000,
    subtitle: "3 shipped releases in public (v0.1 → v0.2 → v0.3), 100% read-only & open source. Try SolPulse live on GitHub Pages — feedback welcome!",
    action: () => {
      switchTab("notes");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
  },
];

const demoState = { active: false, paused: false, index: 0, timer: null, tickInterval: null };

function clearDemoTimers() {
  if (demoState.timer) { clearTimeout(demoState.timer); demoState.timer = null; }
  if (demoState.tickInterval) { clearInterval(demoState.tickInterval); demoState.tickInterval = null; }
}

function stopDemo() {
  clearDemoTimers();
  demoState.active = false;
  demoState.paused = false;
  els.demoOverlay.classList.add("hidden");
  document.body.classList.remove("demo-active");
  els.startDemoBtn.textContent = "▶ Auto Demo v0.3 (66s)";
}

function runDemoStep(idx) {
  clearDemoTimers();
  if (idx < 0) idx = 0;
  if (idx >= demoSteps.length) {
    els.demoStepBadge.textContent = "Done (6 / 6)";
    els.demoSubtitleText.textContent = "SolPulse v0.3 demo complete! Built in public for @SuperteamVN #WinterChallenge.";
    els.demoProgressFill.style.width = "100%";
    demoState.timer = setTimeout(stopDemo, 3000);
    return;
  }
  demoState.index = idx;
  demoState.paused = false;
  els.demoPauseBtn.textContent = "Pause";
  const step = demoSteps[idx];
  els.demoStepBadge.textContent = `v0.3 · Step ${idx + 1} / ${demoSteps.length}`;
  els.demoSubtitleText.textContent = step.subtitle;
  els.demoProgressFill.style.width = "0%";
  step.action();
  const startTs = Date.now();
  demoState.tickInterval = setInterval(() => {
    if (demoState.paused) return;
    const pct = Math.min(100, ((Date.now() - startTs) / step.durationMs) * 100);
    els.demoProgressFill.style.width = `${pct}%`;
  }, 120);
  demoState.timer = setTimeout(() => runDemoStep(idx + 1), step.durationMs);
}

els.startDemoBtn.addEventListener("click", () => {
  if (demoState.active) stopDemo();
  else {
    demoState.active = true;
    document.body.classList.add("demo-active");
    els.demoOverlay.classList.remove("hidden");
    els.startDemoBtn.textContent = "■ Demo Running";
    runDemoStep(0);
  }
});
els.demoPrevBtn.addEventListener("click", () => runDemoStep(demoState.index - 1));
els.demoNextBtn.addEventListener("click", () => runDemoStep(demoState.index + 1));
els.demoStopBtn.addEventListener("click", stopDemo);
els.demoPauseBtn.addEventListener("click", () => {
  if (!demoState.active) return;
  if (!demoState.paused) {
    demoState.paused = true;
    clearDemoTimers();
    els.demoPauseBtn.textContent = "Resume";
  } else {
    runDemoStep(demoState.index);
  }
});

// Deterministic live capture scenes (?scene=1..6) for Race Update #3 MP4
async function runCaptureScene(sceneNum) {
  window.__sceneReady = false;
  const scenes = {
    1: {
      badge: "v0.3 · 1 / 6",
      pct: 16,
      subtitle: "Race Update #3: SolPulse v0.3 — live Devnet benchmark + Head-to-Head Lantern Local vs. Public RPC 5x Jitter Diff.",
      run: async () => {
        switchTab("rpc");
        await runBenchmark();
        await runLanternDiff();
        window.scrollTo(0, 170);
      },
    },
    2: {
      badge: "v0.3 · 2 / 6",
      pct: 34,
      subtitle: "New #1: 5x Jitter Diff compares public RPC tail latency against local Lantern (:8899) & tracks live P50/P75/P90 priority fees.",
      run: async () => {
        switchTab("rpc");
        await runBenchmark();
        await runLanternDiff();
        els.lanternDiffCard.scrollIntoView({ behavior: "instant", block: "center" });
      },
    },
    3: {
      badge: "v0.3 · 3 / 6",
      pct: 52,
      subtitle: "New #2: Token-2022 Withheld-Fee Blocker! Flags 0-balance ATAs with withheldAmount > 0 so spl-token close won't fail onchain.",
      run: async () => {
        switchTab("rent");
        loadSampleAuditPreview();
        window.scrollTo(0, 90);
      },
    },
    4: {
      badge: "v0.3 · 4 / 6",
      pct: 68,
      subtitle: "Live Mint Extension Inspector calls getAccountInfo to audit TransferFeeConfig, FreezeAuthority & Token-2022 extensions live.",
      run: async () => {
        switchTab("rent");
        loadSampleAuditPreview();
        els.mintAddressInput.value = "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU";
        await inspectMint("4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU", "https://api.devnet.solana.com");
        els.mintCard.scrollIntoView({ behavior: "instant", block: "center" });
      },
    },
    5: {
      badge: "v0.3 · 5 / 6",
      pct: 84,
      subtitle: "New #3: Live Blockhash TTL monitor + +15% ComputeBudget snippet generator from real Devnet txs — stop overpaying on 200k default CU!",
      run: async () => {
        switchTab("tx");
        await probeBlockhashTtl();
        await fetchLatestDevnetTx();
        window.scrollTo(0, 140);
      },
    },
    6: {
      badge: "v0.3 · 6 / 6",
      pct: 100,
      subtitle: "3 releases shipped in public (v0.1 → v0.2 → v0.3) for @SuperteamVN #WinterChallenge. Live on GitHub Pages — feedback welcome!",
      run: async () => {
        switchTab("notes");
        window.scrollTo(0, 0);
      },
    },
  };

  const cfg = scenes[sceneNum];
  if (!cfg) {
    window.__sceneReady = true;
    return;
  }
  document.body.classList.add("demo-active");
  els.demoOverlay.classList.remove("hidden");
  document.querySelector(".demo-btn-group")?.classList.add("hidden");
  els.demoStepBadge.textContent = cfg.badge;
  els.demoSubtitleText.textContent = cfg.subtitle;
  els.demoProgressFill.style.width = `${cfg.pct}%`;
  await cfg.run();
  await new Promise((r) => setTimeout(r, 600));
  window.__sceneReady = true;
}

window.addEventListener("DOMContentLoaded", () => {
  updateFeeCalculator();
  const params = new URLSearchParams(window.location.search);
  const scene = Number(params.get("scene"));
  if (scene >= 1 && scene <= 6) {
    runCaptureScene(scene);
  } else {
    runBenchmark();
  }
});
