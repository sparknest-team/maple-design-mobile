# AI quick start

Ask your coding assistant to look up the API for the Maple Vue version installed in your project and read a Vue example in your preferred language.

**For assistants with MCP support**, connect to the Maple website and call `list_versions` to see available releases. [Connect to Maple Vue MCP](/en-US/guide/mcp/)

**For assistants with web access**, start with the site's documentation index and open component or mobile scenario Markdown pages as needed. [Use the LLM documentation index](/en-US/guide/llms/)

Try this request:

> Check which version of `@maple-design/ui-vue` this project has installed. Read its English Select documentation and basic example, then implement a clearable mobile device selector. Include the version you used.

## Find a best practice for a business page

Maple's business scenarios are its official mobile best practices, covering 6 core base patterns (mobile operations board, search list, resource cards, business detail, step form, and results & recovery) plus 5 field workflows (field incident dispatch, mobile approvals, depot asset handover, cluster policy tuning, and field shift execution). [Browse all 11 mobile business scenarios](/en-US/practices/)

For a touch-first creation flow with draft recovery and weak-network retry, call `search_practices` with a workflow keyword or the id `form`, then call `get_practice` for that id ([view Mobile Step Form](/en-US/practices/form/)). Read the touch workflow, Vue entry and local data and navigation modules. Preserve the paths and integrate them with your project's Maple registration and routing setup. For post-submission receipts or detail views, retrieve `result` or `detail` from the same release.

Pass `locale: "en-US"` for English mobile scenario guides and complete single-file Vue examples across all 11 business scenarios.

### Instructions for a project's AGENTS.md

For assistants that read repository instructions, copy this section into the consuming project's `AGENTS.md`:

```markdown
## Maple Vue

- Resolve the installed @maple-design/ui-vue version from the project or lockfile. Pass that exact version and the requested locale to Maple Vue MCP.
- For mobile business pages, call search_practices with a scenario or workflow keyword, then get_practice to read its intended use, touch workflow, entry and dependencies. Follow the returned routes for multi-page flows.
- For individual APIs use get_component to verify props, events and slots, then get_demo to read the referenced Vue example.
- Name the scenario and version used, identify project-specific adaptations, and verify normal, empty, weak-network failure and recovery states. Report missing versions or languages explicitly instead of guessing APIs.
```

## Maintain official examples

Use a component example to explain a specific prop, event or touch interaction. Use a business practice to explain the user's mobile task, recommended component composition and integration points for state, routing and services. If multiple implementations fit a workflow, explain when to choose each in the scenario guide. Each release collects the authored practice pages, their referenced Vue examples and local modules for both LLM indexing and MCP queries.
