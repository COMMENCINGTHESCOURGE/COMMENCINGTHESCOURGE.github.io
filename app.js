document.addEventListener("DOMContentLoaded", () => {
    const terminalInput = document.getElementById("terminal-input");
    const terminalOutput = document.getElementById("terminal-output");
    const terminalWindow = document.getElementById("terminal-emulator");

    // Command database
    const commands = {
        help: {
            description: "Show list of telemetry simulator commands.",
            action: async (write) => {
                write("Available Simulator Commands:", "text-cyan");
                write("  help     - Display this help message.");
                write("  momentum - Simulate 'repo-momentum' repository sync telemetry.");
                write("  risk     - Simulate 'deployment-risk-score' analysis.");
                write("  runbook  - Simulate 'runbook-generator' disaster recovery plan.");
                write("  clear    - Clear the terminal console.");
            }
        },
        momentum: {
            description: "Simulate repo-momentum telemetry.",
            action: async (write) => {
                write("Initializing repo-momentum analyzer...", "text-muted");
                await sleep(600);
                write("Querying GitHub API (COMMENCINGTHESCOURGE/*)...");
                await sleep(800);
                write("Sync Status: 47 repositories queried.", "text-success");
                write("Star Status check: 22 unstarred repositories updated (+1 star).", "text-success");
                write("Calculating commit density and velocity metrics...");
                await sleep(800);
                write("\nCodebase Momentum Matrix:", "text-cyan");
                write("┌──────────────────────────────────┬─────────────────┐");
                write("│ Repository                       │ Momentum Coeff  │");
                write("├──────────────────────────────────┼─────────────────┤");
                write("│ erdos-straus-solver              │ 1.84 (HIGH)     │");
                write("│ trench-builder                   │ 1.52 (HIGH)     │");
                write("│ headroom                         │ 1.39 (STABLE)   │");
                write("│ SubstrateDeltaSieve              │ 1.28 (STABLE)   │");
                write("│ rollback-drill-bot               │ 0.94 (LOW)      │");
                write("└──────────────────────────────────┴─────────────────┘");
                write("GHOST BRAID Bound Ratio: 1.390896 (Vinculum Saturation Checked)", "text-success");
            }
        },
        risk: {
            description: "Simulate deployment risk scoring.",
            action: async (write) => {
                write("Fetching active CI/CD pipeline state...", "text-muted");
                await sleep(500);
                write("Running static analysis heuristics on codebase diff...");
                await sleep(700);
                write("Evaluating risk parameters (Pangea Principle Ruleset):");
                write("  - Cyclomatic complexity drift: +0.02 (LOW)");
                write("  - Maximum nesting limit check: PASS (Flattened < 4 levels)", "text-success");
                write("  - Security policy matcher check: PASS (100% compliant)", "text-success");
                await sleep(600);
                write("\nGenerating Risk Assessment Report:", "text-cyan");
                write("┌───────────────────────────────────────────┐");
                write("│ RISK HEURISTIC SCORE: 0.12 (NEGLIGIBLE)   │");
                write("│ STATUS: APPROVED FOR DEPLOYMENT           │");
                write("└───────────────────────────────────────────┘");
            }
        },
        runbook: {
            description: "Simulate runbook generation.",
            action: async (write) => {
                write("Loading Pangea Principle runbook templates...", "text-muted");
                await sleep(600);
                write("System context: manifold-resonance-d3 Firestore Database");
                write("Scenario: Secondary replication sync failure detected");
                await sleep(800);
                write("\n=== DRILL RESTORATION CHECKLIST ===", "text-cyan");
                write("1. [ ] Check replica sync status: run 'firebase db:status'");
                write("2. [ ] Identify drift: execute 'sync-drift-detector --db manifold-resonance-d3'");
                write("3. [ ] If database is split: run 'rollback-drill-bot --force-revert'");
                write("4. [ ] Verify liaison consistency: propagate load path through physics.py");
                write("5. [ ] Star the target repositories to restore baseline registry");
                write("==================================", "text-cyan");
                write("Template generated successfully under PANGEA-RESTORE-04.md", "text-success");
            }
        },
        vinculum: {
            description: "Run Pangea Vinculum Dialectical stress-test loop.",
            action: async (write) => {
                write("Initializing Dialectical Vinculum State...", "text-cyan");
                await sleep(500);
                write("Substrate: infrastructure | Mode: closed-loop stress-test");
                write("Epoch 1: ADV_ATTACK");
                write("  [ATTACK] Sediment: 0.170 | Cohesion: 0.650 | Bound Ratio: 0.048148", "text-danger");
                await sleep(600);
                write("  [STABILIZE] Density: 0.150 | Cohesion: 0.900 | Bound Ratio: 0.081818", "text-success");
                await sleep(600);
                write("Epoch 2: ADV_ATTACK");
                write("  [ATTACK] Sediment: 0.320 | Cohesion: 0.700 | Bound Ratio: 0.021538", "text-danger");
                await sleep(600);
                write("  [STABILIZE] Density: 0.075 | Cohesion: 0.950 | Bound Ratio: 0.013571", "text-success");
                write("Alert: System Breached! Abstraction Ladder triggered.", "text-warning");
                write("Dialectical Vinculum loop successfully stabilized state.", "text-success");
            }
        },
        sieve: {
            description: "Run Substrate Delta Sieve on project system inputs.",
            action: async (write) => {
                write("Loading Substrate Delta Sieve...", "text-cyan");
                await sleep(500);
                write("Evaluating delta coordinate systems (Patch xiii)...");
                await sleep(600);
                write("1. Angular Delta: checking directional alignment vector...");
                write("   - Project Vector: [0.80, 0.50, 0.90]");
                write("   - Candidate Vector: [0.78, 0.48, 0.88]");
                write("   - Angular Cosine Similarity: 0.9982 (PASS)", "text-success");
                await sleep(500);
                write("2. Statistical Delta: variance-based constraint check...");
                write("   - Sample distribution: [0.81, 0.92, 0.74, 0.85]");
                write("   - Variance: 0.0038 (PASS)", "text-success");
                await sleep(500);
                write("3. Symbolic Delta: checking alignment with established ontology...");
                write("   - Ontology: ['Ghost Braid', 'Pangea Principle', 'GlassToWallRatio']");
                write("   - Checked token: 'Pangea Principle' -> MATCH FOUND (PASS)", "text-success");
                write("\nSubstrate Sieve completed with 100% verification score.", "text-cyan");
            }
        },
        determinism: {
            description: "Analyze floating-point hardware drift vs integer parity.",
            action: async (write) => {
                write("Analyzing Hardware Drift across Substrates...", "text-cyan");
                await sleep(600);
                write("FP Rounding Deviations (after 10,000 steps):");
                write("  - Local CPU (x86_64 FPU):  0.0000% (Baseline)", "text-success");
                write("  - NVIDIA CUDA (FP32 FPUs): 0.0028% (Negligible drift)", "text-warning");
                write("  - AMD ROCm (ASUS GPU):     0.0142% (Subnormal drift detected)", "text-danger");
                write("  - TPU v4 (Lightning bfloat16): 0.0097% (Fast divergence)", "text-danger");
                await sleep(800);
                write("\nApplying Integer Sieve Ring (Z/24Z)...");
                write("  - Local CPU:               0.0000% (No drift)", "text-success");
                write("  - NVIDIA CUDA:             0.0000% (No drift)", "text-success");
                write("  - AMD ROCm:                0.0000% (No drift)", "text-success");
                write("  - TPU v4:                  0.0000% (No drift)", "text-success");
                write("Conclusion: Strict integer arithmetic maintains absolute parity across heterogenous hardware clusters (Kaggle/Colab).", "text-cyan");
            }
        },
        funding: {
            description: "Optimize equipment purchasing via resource allocation.",
            action: async (write) => {
                write("Analyzing Grants, Scholarships & Sponsorship Opportunities...", "text-cyan");
                await sleep(600);
                write("Candidate resources processed through Substrate Delta Sieve:");
                write("  [PASS] NSF SBIR Phase I ($150k, 0.95 alignment) - Academic compliant", "text-success");
                write("  [FAIL] Horde Corp Sponsorship ($80k, 0.45 alignment) - IP Lockout Risk", "text-danger");
                write("  [PASS] Trench LLC Scholarship ($25k, 0.85 alignment) - Open-source aligned", "text-success");
                await sleep(800);
                write("\nOptimal Allocation Solution:", "text-cyan");
                write("  - Total Approved Funding: $175,000");
                write("  - Sieve Score: 0.900 (High compatibility)");
                write("  - Target Procurement: High-Parity GPU Cluster for exact integer sifting.");
                write("Resource allocation optimized successfully.", "text-success");
            }
        }
    };

    // Helper sleep function
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Helper to print a line in the terminal
    function writeLine(text, className = "") {
        const line = document.createElement("div");
        line.className = "terminal-line" + (className ? " " + className : "");
        line.innerText = text;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    // Command parser
    async function processCommand(cmdText) {
        const trimmed = cmdText.trim();
        if (!trimmed) return;

        writeLine(`scourge:~$ ${trimmed}`);
        
        const args = trimmed.split(/\s+/);
        const commandName = args[0].toLowerCase();

        // Disable input during command execution
        terminalInput.disabled = true;

        if (commandName === "clear") {
            terminalOutput.innerHTML = "";
        } else if (commands[commandName]) {
            try {
                await commands[commandName].action(writeLine);
            } catch (err) {
                writeLine(`Execution error: ${err.message}`, "text-danger");
            }
        } else {
            writeLine(`scourge: command not found: ${commandName}`, "text-muted");
            writeLine(`Type 'help' to view available commands.`);
        }

        // Re-enable input and refocus
        terminalInput.disabled = false;
        terminalInput.value = "";
        terminalInput.focus();
    }

    // Focus input on clicking anywhere in terminal window
    terminalWindow.addEventListener("click", () => {
        if (!terminalInput.disabled) {
            terminalInput.focus();
        }
    });

    // Keyboard handler
    terminalInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            processCommand(terminalInput.value);
        }
    });

    // ==========================================
    // 1. Dialectical Vinculum Simulator Logic
    // ==========================================
    const sliderCohesion = document.getElementById("slider-cohesion");
    const sliderDensity = document.getElementById("slider-density");
    const sliderPermeability = document.getElementById("slider-permeability");

    const valCohesion = document.getElementById("val-cohesion");
    const valDensity = document.getElementById("val-density");
    const valPermeability = document.getElementById("val-permeability");

    const btnAttack = document.getElementById("btn-attack");
    const btnStabilize = document.getElementById("btn-stabilize");
    const valBoundRatio = document.getElementById("val-bound-ratio");
    const vinStatus = document.getElementById("vin-status");

    const canvas = document.getElementById("vinculum-chart");
    const ctx = canvas.getContext("2d");

    // History tracking
    let vinculumHistory = [0.15, 0.18, 0.12, 0.14, 0.19];

    // Resize canvas for high DPI
    function setupCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    setupCanvas();
    window.addEventListener("resize", () => {
        setupCanvas();
        drawChart();
    });

    function calculateVinculumRatio() {
        const cohesion = parseFloat(sliderCohesion.value);
        const density = parseFloat(sliderDensity.value);
        const permeability = parseFloat(sliderPermeability.value);

        const water = 0.5;
        const oxidation = 0.1;
        
        // Pangea Principle vinculum: raw * water
        const raw = (cohesion * permeability) / (density + oxidation + 1e-6);
        const boundRatio = raw * water;

        valBoundRatio.innerText = boundRatio.toFixed(6);

        if (boundRatio < 0.10) {
            vinStatus.innerText = "BREACHED";
            vinStatus.style.background = "rgba(255, 95, 86, 0.15)";
            vinStatus.style.borderColor = "#ff5f56";
            vinStatus.style.color = "#ff5f56";
        } else {
            vinStatus.innerText = "ACTIVE";
            vinStatus.style.background = "rgba(0, 240, 255, 0.15)";
            vinStatus.style.borderColor = "var(--cyan-accent)";
            vinStatus.style.color = "var(--cyan-accent)";
        }

        return boundRatio;
    }

    function drawChart() {
        const width = canvas.width / window.devicePixelRatio;
        const height = canvas.height / window.devicePixelRatio;
        
        ctx.clearRect(0, 0, width, height);
        if (vinculumHistory.length < 2) return;

        // Draw grid lines
        ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
        ctx.lineWidth = 1;
        for (let i = 1; i < 4; i++) {
            const y = (height / 4) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Draw data line
        ctx.strokeStyle = "var(--cyan-accent)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        const stepX = width / (vinculumHistory.length - 1);
        const maxVal = Math.max(...vinculumHistory, 0.5);

        for (let i = 0; i < vinculumHistory.length; i++) {
            const x = i * stepX;
            const y = height - (vinculumHistory[i] / maxVal) * (height - 30) - 15;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Fill area under line
        ctx.lineTo((vinculumHistory.length - 1) * stepX, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, "rgba(0, 240, 255, 0.15)");
        grad.addColorStop(1, "rgba(0, 240, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fill();
    }

    function updateSimulation() {
        const ratio = calculateVinculumRatio();
        if (vinculumHistory.length > 25) {
            vinculumHistory.shift();
        }
        vinculumHistory.push(ratio);
        drawChart();
    }

    // Input event handlers
    sliderCohesion.addEventListener("input", () => {
        valCohesion.innerText = sliderCohesion.value;
        updateSimulation();
    });

    sliderDensity.addEventListener("input", () => {
        valDensity.innerText = parseFloat(sliderDensity.value).toFixed(2);
        updateSimulation();
    });

    sliderPermeability.addEventListener("input", () => {
        valPermeability.innerText = parseFloat(sliderPermeability.value).toFixed(2);
        updateSimulation();
    });

    // Adversarial attack: Devil's Advocate
    btnAttack.addEventListener("click", () => {
        let density = parseFloat(sliderDensity.value);
        let cohesion = parseFloat(sliderCohesion.value);

        density = Math.min(5.0, density * 1.5);
        cohesion = Math.max(0.0, cohesion - 0.20);

        sliderDensity.value = density.toFixed(2);
        sliderCohesion.value = cohesion.toFixed(2);

        valDensity.innerText = density.toFixed(2);
        valCohesion.innerText = cohesion.toFixed(2);

        updateSimulation();
    });

    // Vinculum stabilization
    btnStabilize.addEventListener("click", () => {
        let density = parseFloat(sliderDensity.value);
        let cohesion = parseFloat(sliderCohesion.value);
        const currentRatio = calculateVinculumRatio();

        if (currentRatio < 0.10) {
            density = Math.max(0.01, density * 0.5);
            cohesion = Math.min(0.95, cohesion + 0.25);
        } else {
            cohesion = Math.min(1.0, cohesion + 0.15);
        }

        sliderDensity.value = density.toFixed(2);
        sliderCohesion.value = cohesion.toFixed(2);

        valDensity.innerText = density.toFixed(2);
        valCohesion.innerText = cohesion.toFixed(2);

        updateSimulation();
    });

    // Initial setup
    updateSimulation();


    // ==========================================
    // 2. Hardware Drift Simulator Logic
    // ==========================================
    const btnDriftRun = document.getElementById("btn-drift-run");
    const btnDriftReset = document.getElementById("btn-drift-reset");
    const valDriftSteps = document.getElementById("val-drift-steps");

    const driftCpuFloat = document.getElementById("drift-cpu-float");
    const driftNvidiaFloat = document.getElementById("drift-nvidia-float");
    const driftAmdFloat = document.getElementById("drift-amd-float");
    const driftTpuFloat = document.getElementById("drift-tpu-float");

    let driftSteps = 0;

    function runDriftSimulation() {
        driftSteps += 100;
        valDriftSteps.innerText = driftSteps;

        const cpuDrift = 0;
        const nvidiaDrift = driftSteps * 0.0028;
        const amdDrift = driftSteps * 0.0142;
        const tpuDrift = driftSteps * 0.0097;

        driftCpuFloat.innerText = cpuDrift.toFixed(4) + "%";
        driftNvidiaFloat.innerText = nvidiaDrift.toFixed(4) + "%";
        driftAmdFloat.innerText = amdDrift.toFixed(4) + "%";
        driftTpuFloat.innerText = tpuDrift.toFixed(4) + "%";

        updateDriftColor(driftNvidiaFloat, nvidiaDrift, 0.05, 0.5);
        updateDriftColor(driftAmdFloat, amdDrift, 0.05, 0.5);
        updateDriftColor(driftTpuFloat, tpuDrift, 0.05, 0.5);
    }

    function updateDriftColor(element, value, warningThreshold, dangerThreshold) {
        element.className = "drift-value";
        if (value >= dangerThreshold) {
            element.classList.add("drift-unstable");
        } else if (value >= warningThreshold) {
            element.classList.add("drift-warning");
        } else {
            element.classList.add("drift-stable");
        }
    }

    btnDriftRun.addEventListener("click", runDriftSimulation);

    btnDriftReset.addEventListener("click", () => {
        driftSteps = 0;
        valDriftSteps.innerText = "0";
        
        driftCpuFloat.innerText = "0.0000%";
        driftNvidiaFloat.innerText = "0.0000%";
        driftAmdFloat.innerText = "0.0000%";
        driftTpuFloat.innerText = "0.0000%";

        driftCpuFloat.className = "drift-stable";
        driftNvidiaFloat.className = "drift-stable";
        driftAmdFloat.className = "drift-stable";
        driftTpuFloat.className = "drift-stable";
    });


    // ==========================================
    // 3. Resource Sieve & Allocator Logic
    // ==========================================
    const allocCandidatesContainer = document.getElementById("allocation-candidates");
    const valAllocFunding = document.getElementById("val-alloc-funding");
    const valAllocScore = document.getElementById("val-alloc-score");
    const valAllocBuy = document.getElementById("val-alloc-buy");

    function calculateAllocation() {
        const items = allocCandidatesContainer.querySelectorAll(".alloc-item");
        let totalFunding = 0;
        let selectedCount = 0;
        let sumAlignment = 0;
        let anyCompliantFailed = false;

        items.forEach(item => {
            const checkbox = item.querySelector(".alloc-checkbox");
            const cost = parseInt(checkbox.getAttribute("data-cost"));
            const alignment = parseFloat(checkbox.getAttribute("data-align"));
            const compliant = checkbox.getAttribute("data-com") === "true";

            if (checkbox.checked) {
                item.classList.add("active");
                selectedCount++;
                sumAlignment += alignment;
                
                if (compliant) {
                    totalFunding += cost;
                } else {
                    anyCompliantFailed = true;
                }
            } else {
                item.classList.remove("active");
            }
        });

        const avgAlignment = selectedCount > 0 ? (sumAlignment / selectedCount) : 0;
        
        valAllocFunding.innerText = "$" + totalFunding.toLocaleString();
        valAllocScore.innerText = avgAlignment.toFixed(3);

        if (avgAlignment >= 0.80 && !anyCompliantFailed) {
            valAllocScore.className = "drift-stable";
        } else if (avgAlignment >= 0.60 && !anyCompliantFailed) {
            valAllocScore.className = "drift-warning";
        } else {
            valAllocScore.className = "drift-unstable";
        }

        if (totalFunding >= 150000) {
            valAllocBuy.innerText = "High-Parity GPU Cluster";
            valAllocBuy.className = "drift-stable";
        } else if (totalFunding >= 50000) {
            valAllocBuy.innerText = "High-Performance CPU Node";
            valAllocBuy.className = "drift-warning";
        } else {
            valAllocBuy.innerText = "Standard Workstation (Low-Parity)";
            valAllocBuy.className = "drift-unstable";
        }
    }

    allocCandidatesContainer.addEventListener("change", (e) => {
        if (e.target.classList.contains("alloc-checkbox")) {
            calculateAllocation();
        }
    });

    calculateAllocation();
});
