═══════════════════════════════════════════════════════════════════════════
  SCRUM-101 — COMPLETE QA PIPELINE WITH PLAYWRIGHT + MCP
  Application: SauceDemo E-commerce Checkout
  Stack: Playwright v1.56+ · 🎭 Planner / 🎭 Generator / 🎭 Healer · 
         Reporter subagent · Git MCP server
═══════════════════════════════════════════════════════════════════════════

PIPELINE OVERVIEW:
  1. Seed and fixture preparation        (human)
  2. Test plan generation                (🎭 Planner)
  3. Test script generation              (🎭 Generator)
  4. Manual exploratory testing          (human + traces)
  5. Execute and heal loop               (🎭 Healer)
  6. Test reporting and analytics        (Reporter subagent)
  7. Regression and validation           (human + runner)
  8. Release readiness and retrospective (human)
  9. Commit and push to Git              ← NEW closing stage (Git MCP)

═══════════════════════════════════════════════════════════════════════════
  STAGES 1–8 — unchanged
═══════════════════════════════════════════════════════════════════════════

[Stages 1–8 produce: tests/, specs/, exploration-charters/, healer-report,
 patched specs, reports/, regression-report, qa-signoff-report, retrospective]

All work currently lives in the local workspace. Stage 9 closes the loop 
by getting it into version control and onto the team's remote.

═══════════════════════════════════════════════════════════════════════════
  ⭐ STAGE 9 — COMMIT & PUSH TO GIT  (NEW)
  Tools: Git MCP server (cyanheads/git-mcp-server) + GitHub MCP server
═══════════════════════════════════════════════════════════════════════════

OBJECTIVE:
Persist every artifact produced in Stages 1–8 to version control with 
a clean commit history, structured branch strategy, and open PRs ready 
for human review.

WHY A DEDICATED STAGE:
The agentic loop produces a lot of mixed-provenance changes — some 
human-authored (seed.spec.ts), some Planner-generated (specs/), some 
Healer-patched (test files), some auto-generated reports. Bundling 
them into one commit destroys the audit trail. A dedicated commit 
stage uses provenance-aware grouping: each agent's output goes into 
its own commit with a clear marker (planner:, generator:, healer:, 
report:) so human reviewers know exactly what to scrutinize.

MCP SERVER CHOICE:

  Anthropic's official mcp-server-git (12 tools) supports local 
  operations only — status, diff, stage, commit, branch — but NOT 
  push, pull, merge. For a complete commit-and-publish flow, pair it 
  with one of:
  
  Option A (recommended): cyanheads/git-mcp-server
     Full 28-tool coverage including push, pull, merge, rebase, 
     worktree, tags. STDIO + HTTP transport. GPG/SSH signing built in.
     Single server, full workflow.
  
  Option B: official mcp-server-git + GitHub MCP server
     Local commits via the official server, remote operations 
     (push, PR creation) via github-mcp-server. Two servers, but 
     leverages GitHub's first-party tools and PR APIs natively.
  
  Pick based on whether your team is GitHub-only (B is better) or 
  multi-platform / on-prem (A is better).

SETUP (.mcp.json or claude_desktop_config.json):

  Option A — single server:
    {
      "mcpServers": {
        "git": {
          "command": "npx",
          "args": ["-y", "@cyanheads/git-mcp-server"],
          "env": {
            "GIT_SIGN_COMMITS": "true",
            "GIT_AUTHOR_NAME": "QA Pipeline Bot",
            "GIT_AUTHOR_EMAIL": "qa-pipeline@example.com",
            "MCP_ALLOWED_BASE_DIR": "/path/to/repo"
          }
        }
      }
    }

  Option B — paired servers:
    {
      "mcpServers": {
        "git": {
          "command": "uvx",
          "args": ["mcp-server-git", "--repository", "/path/to/repo"]
        },
        "github": {
          "command": "npx",
          "args": ["-y", "@github/github-mcp-server"],
          "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "${GH_TOKEN}" }
        }
      }
    }

COMMIT STRATEGY — PROVENANCE-AWARE COMMITS:

Each commit is grouped by who produced its content. Human reviewers 
can then approve or reject each provenance independently. Conventional 
commits format with provenance prefix:

  human:     <type>(scope): <message>           — Stage 1 work
  planner:   plan(scope): <message>             — Stage 2 specs
  generator: test(scope): <message>             — Stage 3 spec.ts files
  human:     test(scope): exploratory findings  — Stage 4 charter docs
  healer:    fix(scope): <message>              — Stage 5 patches
  report:    docs(scope): cycle reports         — Stage 6 reports
  human:     docs(scope): regression + signoff  — Stages 7–8 reports

BRANCH STRATEGY:

  main                                          ← protected
  └── qa/scrum-101/cycle-{YYYY-MM-DD}/          ← cycle parent branch
      ├── seed-and-plan                         ← Stages 1–2
      ├── generated-tests                       ← Stage 3
      ├── exploratory-findings                  ← Stage 4
      ├── healer-patches                        ← Stage 5 (separate PR!)
      └── cycle-reports                         ← Stages 6–8

Each sub-branch becomes its own PR. Why split? Because Healer patches 
need the most scrutiny — bundling them with reports means reviewers 
skim past dangerous changes. Separate branches force separate reviews.

GIT MCP TOOL CALL SEQUENCE:

  Step 1 — Pre-flight checks
    git_status()                       → ensure no untracked surprises
    git_branches({type: "all"})        → confirm starting on main
    git_log({max_count: 5})            → log starting point
  
  Step 2 — Create cycle parent branch
    git_checkout({branch: "main", create: false})
    git_pull({remote: "origin", branch: "main"})
    git_checkout({
      branch: "qa/scrum-101/cycle-2026-05-02", 
      create: true
    })
  
  Step 3 — Stage 1+2 commit (human prep + Planner output)
    git_checkout({branch: "qa/scrum-101/.../seed-and-plan", create: true})
    git_add({paths: [
      "tests/seed.spec.ts",
      "traceability-matrix.md",
      "planner-input-brief.md",
      "specs/checkout-process.md"
    ]})
    git_commit({
      message: "human+planner: chore(qa): seed fixtures and plan for SCRUM-101\n\n" +
               "- Seed test with authenticatedPage, cartWithItems fixtures\n" +
               "- Traceability matrix mapping AC1-AC5 → scenarios\n" +
               "- Planner-generated test plan covering 10 scenarios\n\n" +
               "Co-authored-by: Planner-Agent <planner@playwright>",
      sign: true
    })
    git_push({remote: "origin", branch: "...", set_upstream: true})
  
  Step 4 — Stage 3 commit (Generator output)
    git_checkout({branch: "qa/scrum-101/.../generated-tests", create: true})
    git_add({paths: ["tests/checkout/"]})
    git_commit({
      message: "generator: test(checkout): generate 10 specs from plan\n\n" +
               "Aligned 1:1 with specs/checkout-process.md\n" +
               "Role-based locators, web-first assertions, zero waits\n\n" +
               "Co-authored-by: Generator-Agent <generator@playwright>"
    })
    git_push({...})
  
  Step 5 — Stage 4 commit (exploratory findings)
    git_checkout({branch: "qa/scrum-101/.../exploratory-findings", create: true})
    git_add({paths: [
      "exploration-charters/",
      "exploratory-bug-list.md",
      "automation-gap-analysis.md"
    ]})
    git_commit({
      message: "human: docs(qa): exploratory testing - 8 charters\n\n" +
               "S1 found: ${S1_count}, S2: ${S2_count}, S3: ${S3_count}\n" +
               "Gap analysis with N findings to feed back to Planner"
    })
    git_push({...})
  
  Step 6 — Stage 5 commit (Healer patches) — CRITICAL: separate PR
    git_checkout({branch: "qa/scrum-101/.../healer-patches", create: true})
    git_add({paths: [
      "tests/checkout/*.spec.ts",   # only patched files
      "healer-report.md"
    ]})
    git_commit({
      message: "healer: fix(checkout): auto-heal selector drift\n\n" +
               "[HEALED]: N selector updates\n" +
               "[BUG]: N tests marked test.fixme - tickets filed\n" +
               "[FLAKY]: N intermittent failures flagged\n\n" +
               "REQUIRES HUMAN REVIEW: every change must be verified\n" +
               "to ensure healer did not weaken assertions.\n\n" +
               "Co-authored-by: Healer-Agent <healer@playwright>"
    })
    git_push({...})
  
  Step 7 — Stage 6+7+8 commit (reports + regression + signoff)
    git_checkout({branch: "qa/scrum-101/.../cycle-reports", create: true})
    git_add({paths: ["reports/"]})
    git_commit({
      message: "report: docs(qa): cycle reports and signoff\n\n" +
               "- Executive summary: ${verdict}\n" +
               "- QA operations report with trend lines\n" +
               "- Defect inventory: ${total_defects} entries\n" +
               "- Coverage report: AC1-AC5 status\n" +
               "- Regression validation: PASS/FAIL\n" +
               "- Sign-off: ${go_no_go}"
    })
    git_push({...})
  
  Step 8 — Open PRs (GitHub MCP if Option B, else manual)
    For each sub-branch, create a PR targeting cycle parent branch:
      pr_create({
        base: "qa/scrum-101/cycle-2026-05-02",
        head: "qa/scrum-101/.../<sub-branch>",
        title: "<provenance>: <summary>",
        body: "<auto-generated from commit message + report links>",
        labels: ["qa", "scrum-101", "<provenance>"],
        reviewers: provenance === "healer" 
                     ? ["@qa-lead", "@senior-dev"]    # extra eyes
                     : ["@qa-lead"]
      })
  
  Step 9 — Final cycle PR (parent → main)
    Once all sub-PRs merged, open final PR:
      pr_create({
        base: "main",
        head: "qa/scrum-101/cycle-2026-05-02",
        title: "QA cycle SCRUM-101 — ${YYYY-MM-DD} — ${verdict}",
        body: <executive-summary.md content>,
        reviewers: ["@release-manager"]
      })

SAFETY CONSTRAINTS:

  • Never commit directly to main — always via cycle branch + PR
  • Never force-push — destroys agent provenance trail
  • Never use git_clean or git_reset --hard from agent — these are 
    destructive and the official server already requires explicit 
    confirmation for them
  • Restrict MCP to repo path via MCP_ALLOWED_BASE_DIR — prevents 
    agent from touching files outside the project
  • Sign all commits (GIT_SIGN_COMMITS=true) so reviewers can verify 
    provenance cryptographically
  • Configure .gitignore to exclude trace.zip files larger than 
    50MB — they're in CI artifacts, don't bloat the repo
  • Use Git LFS for screenshots and videos if they must be committed

WHAT TO COMMIT vs WHAT TO ARCHIVE:

  Commit (small, durable, reviewable):
    ✓ tests/ source
    ✓ specs/ Markdown plans
    ✓ exploration-charters/ session notes
    ✓ reports/*.md (executive, operations, defects, coverage)
    ✓ reports/cycle-metrics.json
    ✓ healer-report.md
  
  Archive elsewhere (large, ephemeral, not source-of-truth):
    ✗ trace.zip files            → CI artifact storage
    ✗ Videos                     → S3 / artifact bucket
    ✗ Screenshots                → linked from reports, not committed
    ✗ playwright-report/         → host on Pages or artifact server
    ✗ test-results/ raw output   → CI artifact

DELIVERABLES:
  → 5 sub-branches pushed to origin
  → 5 PRs opened with appropriate reviewers and labels
  → 1 final cycle-summary PR targeting main
  → Cycle commit log: every artifact traceable to its agent provenance
  → Slack/Teams notification with PR links

QUALITY GATE:
  ✓ git_status() returns clean tree (no uncommitted work)
  ✓ All 5 sub-branches exist on origin
  ✓ All 5 PRs open and assigned to correct reviewers
  ✓ Healer-patches PR has elevated reviewer list (extra scrutiny)
  ✓ Final cycle PR links to executive-summary.md
  ✓ No artifact larger than the configured size threshold committed

═══════════════════════════════════════════════════════════════════════════
  ORCHESTRATION RULES (FINAL)
═══════════════════════════════════════════════════════════════════════════

PIPELINE FLOW:
  1 (human prep)
    → 2 (@planner)
    → 3 (@generator)
    → 4 (human exploratory)
    → 5 (@healer: execute + heal)
    → 6 (@reporter: synthesize reports)
    → 7 (human regression)
    → 8 (human sign-off)
    → 9 (Git MCP: commit + push + open PRs)

WHO TOUCHES THE REPO:
  Planner, Generator, Healer, Reporter all WRITE files to the 
  workspace — but ONLY Stage 9 touches Git. This separation is 
  intentional. Agents shouldn't commit mid-cycle because:
    • They might commit broken intermediate state
    • Provenance gets muddled if every agent commits its own work
    • Human review windows close prematurely

  Stage 9 is the ONE place where the workspace becomes durable.

ROLLBACK:
  If Stage 9 reveals problems (failed gate, missing artifacts, 
  reviewer rejection), the cycle branch can be deleted and re-run. 
  Nothing has reached main yet. This is why all agent work flows 
  through cycle branches, never directly to trunk.

═══════════════════════════════════════════════════════════════════════════
  BEGIN EXECUTION
═══════════════════════════════════════════════════════════════════════════

Stages 1 → 9 in order. Verify each gate. The cycle is not complete 
until Stage 9 produces 5 open PRs and notifies the team.