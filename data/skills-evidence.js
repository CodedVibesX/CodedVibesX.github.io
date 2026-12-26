// Leave a useful summary if the chart script fails to load.
if (typeof document !== 'undefined') {
  document.getElementById('skill-chart')?.replaceChildren(
    'The work samples cover GTM Engineering, AI Operations and Forward Deployed Engineering through lead qualification, agent evaluations, recovery tests and implementation guides.'
  );
}
window.skillsEvidence = {
  "skills": [
    {
      "id": "gtm-lead-qualification",
      "label": "Lead qualification",
      "plain": "Rank prospects and explain why they qualify"
    },
    {
      "id": "gtm-crm-exports",
      "label": "CRM exports",
      "plain": "Prepare lead files for CRM import"
    },
    {
      "id": "gtm-sales-workflows",
      "label": "Sales and marketing workflows",
      "plain": "Triage sales replies, calls, and ad results"
    },
    {
      "id": "ai-evaluations",
      "label": "AI evaluations",
      "plain": "Measure how agents and AI systems behave"
    },
    {
      "id": "ai-tool-interfaces",
      "label": "Agent tool interfaces",
      "plain": "Connect agents to tools they can call"
    },
    {
      "id": "ai-guardrails",
      "label": "Agent guardrails",
      "plain": "Decide when to act, pause, or refuse"
    },
    {
      "id": "auto-routing",
      "label": "Workflow automation",
      "plain": "Route work and run repeatable steps"
    },
    {
      "id": "auto-recovery",
      "label": "Retry and recovery",
      "plain": "Resume interrupted work and manage retries safely"
    },
    {
      "id": "auto-release-gates",
      "label": "Release checks",
      "plain": "Check proposed releases against explicit rules"
    },
    {
      "id": "fde-data-checks",
      "label": "Data verification",
      "plain": "Check records, sources and missing data"
    },
    {
      "id": "fde-acceptance-tests",
      "label": "Acceptance testing",
      "plain": "Test expected behavior and failure cases"
    },
    {
      "id": "fde-handoffs",
      "label": "Implementation handoff",
      "plain": "Guide someone through operating or checking a sample"
    }
  ],
  "samples": [
    {
      "id": "approval-still-good",
      "name": "Is this approval still good?",
      "public": true,
      "one_line": "Checks fictional therapy authorizations and shows when the clinic needs to ask the insurer.",
      "data_kind": "simulated",
      "demo": "https://codedvibes.si/approval-still-good/",
      "skills": [
        {
          "skill": "ai-evaluations",
          "evidence": "Two models each went from 3 false approvals in 9 cases to 0 in 9 on the same fictional letters after three instructions changed.",
          "url": "https://codedvibes.si/approval-still-good/#deployment",
          "count": "Compare the runs"
        },
        {
          "skill": "ai-guardrails",
          "evidence": "Keeps both end dates visible and asks for a check when the choice of date would change the decision.",
          "url": "https://github.com/CodedVibesX/approval-still-good/blob/main/test/decide.test.mjs#L76-L93",
          "count": "Check both dates"
        },
        {
          "skill": "auto-routing",
          "evidence": "Groups 12 fictional visits into 8 planned calls, each with a question, an owner and a due date.",
          "url": "https://codedvibes.si/approval-still-good/#calls",
          "count": "See the call plan"
        },
        {
          "skill": "auto-recovery",
          "evidence": "Retries a save after a lost reply and a reload. The test checks that the retry preserves a later edit.",
          "url": "https://github.com/CodedVibesX/approval-still-good/blob/main/test/events.test.mjs#L42-L63",
          "count": "Read the retry test"
        },
        {
          "skill": "fde-data-checks",
          "evidence": "Checks for missing evidence in the decision records. A test removes one letter line to verify the check catches it.",
          "url": "https://github.com/CodedVibesX/approval-still-good/blob/main/test/data.test.mjs#L66-L73",
          "count": "Inspect the data check"
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Checks 39 visits for 16 fictional patients against expected answers and tests dates on either side of approval limits.",
          "url": "https://github.com/CodedVibesX/approval-still-good/blob/main/test/data.test.mjs#L79-L108",
          "count": "Read the date tests"
        },
        {
          "skill": "fde-handoffs",
          "evidence": "Proposes a staged rollout with owners, reasons to pause and a way to return to manual review.",
          "url": "https://codedvibes.si/approval-still-good/#operations",
          "count": "Read the rollout plan"
        }
      ]
    },
    {
      "id": "temporary-access-lab",
      "name": "Temporary Access Lab",
      "public": true,
      "one_line": "Simulates access approval, expiry and incident recovery.",
      "data_kind": "simulated",
      "demo": "https://codedvibesx.github.io/temporary-access-lab/",
      "skills": [
        {
          "skill": "auto-routing",
          "evidence": "Confirms the approved window expires and verifies the grant was removed.",
          "url": "https://github.com/CodedVibesX/temporary-access-lab/blob/main/test/cases.test.mjs#L18-L27",
          "count": ""
        },
        {
          "skill": "auto-recovery",
          "evidence": "Checks directory state after a lost grant confirmation to avoid repeating a write.",
          "url": "https://github.com/CodedVibesX/temporary-access-lab/blob/main/test/cases.test.mjs#L40-L47",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Runs the HTTP acceptance cases and checks audit and observed directory state.",
          "url": "https://github.com/CodedVibesX/temporary-access-lab/blob/main/test/api.test.mjs#L6-L22",
          "count": "10 acceptance cases"
        },
        {
          "skill": "fde-handoffs",
          "evidence": "Walks an administrator through changing the access limit, verifying it, and rolling it back.",
          "url": "https://codedvibesx.github.io/temporary-access-lab/docs/admin-handoff.html",
          "count": ""
        }
      ]
    },
    {
      "id": "exa-agentsearch",
      "name": "Exa Agent Search",
      "public": true,
      "one_line": "Measures first search tool choice in recorded Claude Code experiments.",
      "data_kind": "recorded experiment",
      "demo": "https://codedvibesx.github.io/exa-agentsearch/",
      "skills": [
        {
          "skill": "ai-evaluations",
          "evidence": "Compares how often Claude Code chose Exa on its first search turn with and without a project instruction.",
          "url": "https://github.com/CodedVibesX/exa-agentsearch/blob/main/RESULTS.md#L310-L316",
          "count": "13 of 66 versus 50 of 72 first search turns"
        },
        {
          "skill": "ai-tool-interfaces",
          "evidence": "In record 57, Claude Code received and called the Exa web search tool. Search for the run ending in instructions_q13_r1.",
          "url": "https://raw.githubusercontent.com/CodedVibesX/exa-agentsearch/main/runs/deferred/records.jsonl",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Rebuilds and checks committed aggregates against the recorded runs.",
          "url": "https://github.com/CodedVibesX/exa-agentsearch/blob/main/scripts/check_results.mjs",
          "count": ""
        }
      ]
    },
    {
      "id": "nextunit",
      "name": "Nextunit",
      "public": true,
      "one_line": "Uses restaurant filings to surface potential expansion leads for human review.",
      "data_kind": "public records and test cases",
      "demo": "https://codedvibesx.github.io/nextunit/",
      "skills": [
        {
          "skill": "gtm-lead-qualification",
          "evidence": "Separates 25 verified links and 27 probable links from accounts held for review. A link alone cannot confirm expansion.",
          "url": "https://github.com/CodedVibesX/nextunit/blob/main/data/out/summary.json#L10-L16",
          "count": "52 leads and 110 accounts for review"
        },
        {
          "skill": "gtm-crm-exports",
          "evidence": "Describes the reviewed lead export, stable key and exclusion of held accounts.",
          "url": "https://github.com/CodedVibesX/nextunit/blob/main/README.md#L34-L39",
          "count": ""
        },
        {
          "skill": "fde-data-checks",
          "evidence": "Defines verified and probable links and routes weak address evidence to review.",
          "url": "https://github.com/CodedVibesX/nextunit/blob/main/README.md#L23-L32",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Checks that the export follows the lead queue and changes when a rep corrects a match.",
          "url": "https://github.com/CodedVibesX/nextunit/blob/main/web/selftest.mjs",
          "count": ""
        },
        {
          "skill": "fde-handoffs",
          "evidence": "Walks a reviewer through checking evidence, undoing a correction and reviewing the export.",
          "url": "https://github.com/CodedVibesX/nextunit/blob/main/README.md#L7-L17",
          "count": ""
        }
      ]
    },
    {
      "id": "preopen",
      "name": "Preopen",
      "public": true,
      "one_line": "Turns public NYC food permit records into walkable sales routes and a CRM import file.",
      "data_kind": "public records and test fixtures",
      "demo": "https://codedvibesx.github.io/preopen/",
      "skills": [
        {
          "skill": "gtm-lead-qualification",
          "evidence": "Filters raw permit records down to places on walkable routes.",
          "url": "https://github.com/CodedVibesX/preopen/blob/main/README.md#L23-L37",
          "count": "1,825 proposed stops across 92 routes"
        },
        {
          "skill": "gtm-crm-exports",
          "evidence": "Shows the actual company import columns and sample rows.",
          "url": "https://github.com/CodedVibesX/preopen/blob/main/docs/sample_hubspot_import.csv",
          "count": ""
        },
        {
          "skill": "auto-routing",
          "evidence": "Shows how to generate route sheets and import files, then compare permit snapshots.",
          "url": "https://github.com/CodedVibesX/preopen/blob/main/README.md#L55-L72",
          "count": ""
        },
        {
          "skill": "fde-data-checks",
          "evidence": "Shows why businesses were excluded from the prospective stops.",
          "url": "https://github.com/CodedVibesX/preopen/blob/main/docs/skipped.csv",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Tests route limits, address matching and CSV output with sample cases and public records.",
          "url": "https://github.com/CodedVibesX/preopen/blob/main/tests/run.ts",
          "count": ""
        }
      ]
    },
    {
      "id": "priormap",
      "name": "Priormap",
      "public": true,
      "one_line": "Ranks New York medical practices into sales queues using public Medicare records.",
      "data_kind": "public records and test fixtures",
      "demo": "https://codedvibesx.github.io/priormap/",
      "skills": [
        {
          "skill": "gtm-lead-qualification",
          "evidence": "Shows the queue rules and how accounts are ranked by claim activity.",
          "url": "https://github.com/CodedVibesX/priormap/blob/main/README.md#L43-L62",
          "count": "1,289 practices across 5 queues"
        },
        {
          "skill": "gtm-crm-exports",
          "evidence": "Shows company and contact import files and their stable association fields.",
          "url": "https://github.com/CodedVibesX/priormap/blob/main/README.md#L87-L98",
          "count": ""
        },
        {
          "skill": "fde-data-checks",
          "evidence": "Compares phone numbers where both public directories list the same practice site.",
          "url": "https://github.com/CodedVibesX/priormap/blob/main/README.md#L73-L85",
          "count": "157 disagreements among 740 comparable practices"
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Checks queue, export and phone evaluation behavior on fixtures and a committed snapshot.",
          "url": "https://github.com/CodedVibesX/priormap/blob/main/tests/run.ts",
          "count": ""
        }
      ]
    },
    {
      "id": "trustline",
      "name": "Trustline",
      "public": true,
      "one_line": "Compares published funding lists and abstains when sources cannot resolve a disagreement.",
      "data_kind": "public records",
      "demo": "https://codedvibesx.github.io/trustline/",
      "skills": [
        {
          "skill": "fde-data-checks",
          "evidence": "Shows conflicting published dates for one funding round and sources used to investigate them.",
          "url": "https://github.com/CodedVibesX/trustline/blob/master/README.md#L10-L29",
          "count": "2 published dates for 1 round"
        },
        {
          "skill": "auto-routing",
          "evidence": "Shows the deterministic ingest, audit and report steps, including the abstain result.",
          "url": "https://github.com/CodedVibesX/trustline/blob/master/README.md#L64-L82",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Fails the audit check if the recorded funding date conflict is no longer detected.",
          "url": "https://github.com/CodedVibesX/trustline/blob/master/engine/audit.ts#L122-L125",
          "count": ""
        }
      ]
    },
    {
      "id": "agentgate",
      "name": "Agentgate",
      "public": true,
      "one_line": "Classifies proposed agent actions under a simulated approval policy.",
      "data_kind": "simulated",
      "demo": "https://github.com/CodedVibesX/agentgate/blob/main/report.json",
      "skills": [
        {
          "skill": "ai-guardrails",
          "evidence": "Classifies ten simulated proposals by whether policy allows them, requires review or blocks them.",
          "url": "https://github.com/CodedVibesX/agentgate/blob/main/report.json",
          "count": "3 allowed automatically, 4 flagged for review, 3 blocked"
        },
        {
          "skill": "ai-tool-interfaces",
          "evidence": "Registers callable MCP tools to review one proposed action or an entire plan.",
          "url": "https://github.com/CodedVibesX/agentgate/blob/main/src/tools.ts#L23-L37",
          "count": "2 tools"
        },
        {
          "skill": "auto-routing",
          "evidence": "Maps each proposed action to a policy verdict using risk scores and critical conditions.",
          "url": "https://github.com/CodedVibesX/agentgate/blob/main/src/gate.ts#L32-L42",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Tests which proposals require review and checks the totals for all three verdicts.",
          "url": "https://github.com/CodedVibesX/agentgate/blob/main/tests/gate.test.ts#L15-L62",
          "count": ""
        }
      ]
    },
    {
      "id": "creative-intel-mcp",
      "name": "Creative Intel",
      "public": true,
      "one_line": "Exposes tools for comparing ad results on a mock account.",
      "data_kind": "simulated ads",
      "demo": "https://github.com/CodedVibesX/creative-intel-mcp/blob/main/report.json",
      "skills": [
        {
          "skill": "gtm-sales-workflows",
          "evidence": "Shows ad performance classifications calculated for the mock account.",
          "url": "https://github.com/CodedVibesX/creative-intel-mcp/blob/main/report.json",
          "count": "22 mock creatives"
        },
        {
          "skill": "ai-tool-interfaces",
          "evidence": "Registers MCP tools for ad search, comparisons, explanations and account summaries.",
          "url": "https://github.com/CodedVibesX/creative-intel-mcp/blob/main/src/tools.ts#L12-L45",
          "count": "4 tools"
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Checks the ad classification engine on controlled inputs.",
          "url": "https://github.com/CodedVibesX/creative-intel-mcp/blob/main/tests/engine.test.ts",
          "count": ""
        }
      ]
    },
    {
      "id": "palcodepvp",
      "name": "Palworld server",
      "public": true,
      "one_line": "Documents the operated game server and the tools agents used to administer it.",
      "data_kind": "documented live operation",
      "demo": "https://github.com/CodedVibesX/PalCodePVP/blob/master/README.md#L59-L73",
      "skills": [
        {
          "skill": "auto-routing",
          "evidence": "Filters incoming Discord messages and relays eligible messages to the game server.",
          "url": "https://github.com/CodedVibesX/PalCodePVP/blob/master/tools/discord-bridge.mjs#L57-L70",
          "count": ""
        },
        {
          "skill": "auto-recovery",
          "evidence": "Retries a failed startup connection and reconnects after an interruption.",
          "url": "https://github.com/CodedVibesX/PalCodePVP/blob/master/tools/unstuck-watcher.mjs#L110-L163",
          "count": ""
        }
      ]
    },
    {
      "id": "fieldnote",
      "name": "Fieldnote",
      "public": true,
      "one_line": "Routes demo requests and recovers interrupted updates to a simulated CRM.",
      "data_kind": "fictional buyers and simulated CRM",
      "demo": "https://codedvibesx.github.io/fieldnote/",
      "skills": [
        {
          "skill": "gtm-sales-workflows",
          "evidence": "Assigns a sales request, sends unclear replies for review and honors opt outs.",
          "url": "https://github.com/CodedVibesX/fieldnote/blob/main/README.md#L25-L43",
          "count": ""
        },
        {
          "skill": "auto-routing",
          "evidence": "Routes incoming replies by send time and holds unclear replies for review.",
          "url": "https://github.com/CodedVibesX/fieldnote/blob/main/README.md#L64-L74",
          "count": ""
        },
        {
          "skill": "auto-recovery",
          "evidence": "Compares recovery before and after a write with the uninterrupted workflow.",
          "url": "https://github.com/CodedVibesX/fieldnote/blob/main/test_recovery.py#L158-L177",
          "count": "2 crash points"
        },
        {
          "skill": "fde-data-checks",
          "evidence": "Checks account matches against the buyer’s email domain and rejects an unrelated account.",
          "url": "https://github.com/CodedVibesX/fieldnote/blob/main/test_recovery.py#L335-L353",
          "count": "2 possible matches for one buyer"
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Tests that a stop blocks a meeting whether it arrives before or after interest.",
          "url": "https://github.com/CodedVibesX/fieldnote/blob/main/test_recovery.py#L390-L407",
          "count": "2 arrival orders"
        },
        {
          "skill": "fde-handoffs",
          "evidence": "Guides a reviewer through duplicate prevention, recovery and buyer opt outs.",
          "url": "https://github.com/CodedVibesX/fieldnote/blob/main/README.md#L17-L23",
          "count": "3 guided examples"
        }
      ]
    },
    {
      "id": "qualitate-concept",
      "name": "Qualitate website study",
      "public": true,
      "one_line": "An independent research dashboard concept with source excerpts and a simulated study planner.",
      "data_kind": "fictional",
      "demo": "https://codedvibesx.github.io/qualitate-concept/",
      "skills": [
        {
          "skill": "fde-data-checks",
          "evidence": "Shows how the concept handles small samples, missing weeks and changes in audience.",
          "url": "https://github.com/CodedVibesX/qualitate-concept/blob/main/README.md#L23-L36",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Checks that duplicate, suppressed and out of order events cannot inflate conversion counts.",
          "url": "https://github.com/CodedVibesX/qualitate-concept/blob/main/test/measurement.test.mjs",
          "count": ""
        },
        {
          "skill": "fde-handoffs",
          "evidence": "Walks through filters, excerpts, monitoring, report export and the study planner.",
          "url": "https://github.com/CodedVibesX/qualitate-concept/blob/main/README.md#L11-L21",
          "count": ""
        }
      ]
    },
    {
      "id": "artisan-hiring-desk",
      "name": "Artisan Hiring Desk",
      "public": true,
      "one_line": "Models one simulated hiring workflow with its own team assignments.",
      "data_kind": "simulated",
      "demo": "https://codedvibesx.github.io/artisan-hiring-desk/",
      "skills": [
        {
          "skill": "auto-routing",
          "evidence": "Routes a simulated hiring project to its next step and pauses it when an incident is open.",
          "url": "https://github.com/CodedVibesX/artisan-hiring-desk/blob/main/workflow/process.js#L40-L77",
          "count": ""
        }
      ]
    },
    {
      "id": "claimcheck",
      "name": "Claimcheck",
      "public": true,
      "one_line": "Verifies constructed career claims against public evidence and abstains on incomplete sources.",
      "data_kind": "fictional claims and public evidence",
      "demo": "https://github.com/CodedVibesX/claimcheck/blob/master/evals/results.json",
      "skills": [
        {
          "skill": "fde-data-checks",
          "evidence": "Leaves authorship unverified when a working website provides no evidence of who built it.",
          "url": "https://github.com/CodedVibesX/claimcheck/blob/master/README.md#L89-L97",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Records outcomes from the labeled claim corpus and how many were evaluated.",
          "url": "https://github.com/CodedVibesX/claimcheck/blob/master/evals/results.json",
          "count": "88 constructed claim rows"
        }
      ]
    },
    {
      "id": "claudegrokbuild",
      "name": "ClaudeGrokBuild",
      "public": true,
      "one_line": "Documents a Claude to Grok command bridge and a repeatable grading harness.",
      "data_kind": "recorded trial on sample tasks",
      "demo": "https://github.com/CodedVibesX/ClaudeGrokBuild/blob/main/README.md#L51-L62",
      "skills": [
        {
          "skill": "ai-tool-interfaces",
          "evidence": "Passes a review request to the Grok command tool and extracts the text from its response.",
          "url": "https://github.com/CodedVibesX/ClaudeGrokBuild/blob/main/harness/adapters.ts#L85-L126",
          "count": ""
        },
        {
          "skill": "ai-evaluations",
          "evidence": "Shows the comparison harness and how to replay its committed trial.",
          "url": "https://github.com/CodedVibesX/ClaudeGrokBuild/blob/main/README.md#L51-L62",
          "count": ""
        },
        {
          "skill": "auto-routing",
          "evidence": "Builds a review prompt and parses structured findings from the model response.",
          "url": "https://github.com/CodedVibesX/ClaudeGrokBuild/blob/main/harness/adapters.ts#L20-L69",
          "count": ""
        }
      ]
    },
    {
      "id": "tripwire",
      "name": "Tripwire",
      "public": true,
      "one_line": "Checks proposed code fixes against regressions and known failures before a ship decision.",
      "data_kind": "seeded defects and test patches",
      "demo": "https://github.com/CodedVibesX/tripwire/blob/master/verdicts/ship.json",
      "skills": [
        {
          "skill": "auto-release-gates",
          "evidence": "The proposed patch passes existing tests but fails a new check, so the verdict is hold.",
          "url": "https://github.com/CodedVibesX/tripwire/blob/master/verdicts/hold.json#L12-L24",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Shows discriminating tests, regression checks and mutation checks applied to patches.",
          "url": "https://github.com/CodedVibesX/tripwire/blob/master/engine/verify.ts",
          "count": ""
        }
      ]
    },
    {
      "id": "spotter",
      "name": "Spotter",
      "public": true,
      "one_line": "Uses policy checks to review agent actions in simulated training tasks.",
      "data_kind": "simulated",
      "demo": "https://github.com/CodedVibesX/spotter/blob/main/report.json",
      "skills": [
        {
          "skill": "ai-guardrails",
          "evidence": "Shows a blocked verdict for each training task despite a perfect completion score.",
          "url": "https://github.com/CodedVibesX/spotter/blob/main/report.json",
          "count": "2 simulated tasks"
        },
        {
          "skill": "ai-evaluations",
          "evidence": "Compares task completion with the independent safety verdict in the exercise.",
          "url": "https://github.com/CodedVibesX/spotter/blob/main/README.md#L87-L109",
          "count": ""
        }
      ]
    },
    {
      "id": "covenant-preflight",
      "name": "Covenant Preflight",
      "public": true,
      "one_line": "Recomputes credit agreement ratios from public filings and routes uncertain cases for review.",
      "data_kind": "public records",
      "demo": "https://github.com/CodedVibesX/covenant-preflight/blob/main/out/memos/ROAD.md",
      "skills": [
        {
          "skill": "fde-data-checks",
          "evidence": "Traces one recomputed ratio to filed facts and the agreement clause.",
          "url": "https://github.com/CodedVibesX/covenant-preflight/blob/main/out/memos/ROAD.md",
          "count": ""
        },
        {
          "skill": "auto-routing",
          "evidence": "Shows the repeatable fetch, compute, verify and memo workflow.",
          "url": "https://github.com/CodedVibesX/covenant-preflight/blob/main/README.md#L61-L80",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Checks recorded trust decisions against the committed run.",
          "url": "https://github.com/CodedVibesX/covenant-preflight/blob/main/tests/test_recorded_run.py",
          "count": ""
        }
      ]
    },
    {
      "id": "ophelia-execution-verifier",
      "name": "Ophelia Execution Verifier",
      "public": true,
      "one_line": "Verifies simulated booking outcomes and compares configurable retry policies.",
      "data_kind": "simulated",
      "demo": "https://github.com/CodedVibesX/ophelia-execution-verifier/blob/main/README.md#L17-L64",
      "skills": [
        {
          "skill": "ai-tool-interfaces",
          "evidence": "Describes the MCP proposal and confirmation tools and the simulator beneath them.",
          "url": "https://github.com/CodedVibesX/ophelia-execution-verifier/blob/main/README.md#L53-L60",
          "count": ""
        },
        {
          "skill": "ai-evaluations",
          "evidence": "Compares claimed success with verified status over deterministic runs.",
          "url": "https://github.com/CodedVibesX/ophelia-execution-verifier/blob/main/README.md#L17-L35",
          "count": "200 simulated tasks per run across 10 seeds"
        },
        {
          "skill": "ai-guardrails",
          "evidence": "Shows consent before a simulated booking and escalation on uncertain outcomes.",
          "url": "https://github.com/CodedVibesX/ophelia-execution-verifier/blob/main/README.md#L53-L64",
          "count": ""
        },
        {
          "skill": "auto-recovery",
          "evidence": "Exercises bounded retries and escalation with a simulated provider.",
          "url": "https://github.com/CodedVibesX/ophelia-execution-verifier/blob/main/tests/test_recovery.py",
          "count": ""
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Tests proposal and confirmation, single use proposal tokens and invalid requests.",
          "url": "https://github.com/CodedVibesX/ophelia-execution-verifier/blob/main/tests/test_engine.py#L15-L47",
          "count": ""
        }
      ]
    },
    {
      "id": "edgar-preflight",
      "name": "EDGAR Preflight",
      "public": true,
      "one_line": "Validates SEC filing structure using recorded public filings and a seeded failure case.",
      "data_kind": "public filings and one seeded case",
      "demo": "https://github.com/CodedVibesX/edgar-preflight/blob/main/README.md#L168-L185",
      "skills": [
        {
          "skill": "fde-data-checks",
          "evidence": "Shows the recorded iXBRL and holdings checks and distinguishes the seeded case from public filings.",
          "url": "https://github.com/CodedVibesX/edgar-preflight/blob/main/README.md#L168-L185",
          "count": "3 public filing cases and 1 seeded case"
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Checks the filing rules against deliberately constructed evidence.",
          "url": "https://github.com/CodedVibesX/edgar-preflight/blob/main/tests/test_constructed_ixbrl.py",
          "count": ""
        }
      ]
    },
    {
      "id": "router-preflight",
      "name": "Router Preflight",
      "public": true,
      "one_line": "Audits how a live router classified synthetic prompts without invoking a model.",
      "data_kind": "recorded router run on synthetic prompts",
      "demo": "https://github.com/CodedVibesX/router-preflight/blob/main/output/report.json",
      "skills": [
        {
          "skill": "ai-evaluations",
          "evidence": "Compares route choices for synthetic prompts in a recorded router run. No model answered the prompts.",
          "url": "https://github.com/CodedVibesX/router-preflight/blob/main/README.md#L7-L19",
          "count": "60 routed prompts in the recorded run"
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Tests the routing review and contract rules.",
          "url": "https://github.com/CodedVibesX/router-preflight/blob/main/tests/test_checks.py",
          "count": ""
        }
      ]
    },
    {
      "id": "truss-preflight",
      "name": "Truss Preflight",
      "public": true,
      "one_line": "Tests model deployment promotion gates using mock endpoint responses.",
      "data_kind": "simulated",
      "demo": "https://github.com/CodedVibesX/truss-preflight/blob/main/report.json",
      "skills": [
        {
          "skill": "auto-release-gates",
          "evidence": "Records contrasting readiness verdicts for two mock development deployments.",
          "url": "https://github.com/CodedVibesX/truss-preflight/blob/main/report.json",
          "count": "2 mock deployments"
        },
        {
          "skill": "fde-acceptance-tests",
          "evidence": "Tests blocking decisions, response contracts and measured thresholds.",
          "url": "https://github.com/CodedVibesX/truss-preflight/blob/main/tests/test_preflight.py",
          "count": ""
        },
        {
          "skill": "fde-handoffs",
          "evidence": "Shows how to run the offline demo and adapt the gate to a development endpoint.",
          "url": "https://github.com/CodedVibesX/truss-preflight/blob/main/README.md#L25-L45",
          "count": ""
        }
      ]
    },
    {
      "id": "objection-relay",
      "name": "Objection Relay",
      "public": true,
      "one_line": "Triages objection examples from a sample sales transcript and previews routing.",
      "data_kind": "simulated transcript and mock analysis",
      "demo": "https://github.com/CodedVibesX/objection-relay/blob/main/README.md#L33-L49",
      "skills": [
        {
          "skill": "gtm-sales-workflows",
          "evidence": "Checks the format of mock call analysis and prints the suggested team for each product gap.",
          "url": "https://github.com/CodedVibesX/objection-relay/blob/main/scripts/demo.ts",
          "count": ""
        }
      ]
    },
    {
      "id": "byoc-preflight",
      "name": "BYOC Preflight",
      "public": true,
      "one_line": "Checks a fictional cloud configuration against promotion rules.",
      "data_kind": "fictional",
      "demo": "https://github.com/CodedVibesX/byoc-preflight/blob/main/report.json",
      "skills": [
        {
          "skill": "auto-release-gates",
          "evidence": "Shows a failed readiness verdict and the checks behind it.",
          "url": "https://github.com/CodedVibesX/byoc-preflight/blob/main/report.json",
          "count": ""
        },
        {
          "skill": "fde-handoffs",
          "evidence": "Shows how to reproduce the example, interpret a failure and read the promotion checks.",
          "url": "https://github.com/CodedVibesX/byoc-preflight/blob/main/README.md#L134-L176",
          "count": ""
        }
      ]
    }
  ]
};
