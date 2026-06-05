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
});
