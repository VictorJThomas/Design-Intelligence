---
name: research-design-reference
description: Answer a design question with evidence from the library and primary sources, and record what was learned. Use for questions such as how good products handle a given interaction.
argument-hint: "<question>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

1. `di search <topic>`. If the library answers it with adequate confidence, report that with ids and stop.
2. Otherwise research primary sources. For breadth, use the `design-researcher` agent.
3. Separate what is observed in shipped products, what is emerging, what is forecast and what is unknown.
4. Give a recommendation, its confidence and what would change it.
5. If the finding is reusable, offer to record it with the update-design-knowledge skill.
