# MCP setup

**Setup preview.** The public Maple MCP endpoint is being prepared. The steps, tool names and parameters below describe the intended interface and will be checked against the deployed service. Once deployed, use the Maple Vue endpoint `https://maple.show/vue/mcp` and select **Streamable HTTP**. Until then, see the [English documentation index](/llms.en-US.txt) and [mobile business scenarios](/en-US/showcasePractices/).

## Configure your client

**Cursor** uses the project's `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "maple-vue": { "url": "https://maple.show/vue/mcp" }
  }
}
```

**VS Code** uses the project's `.vscode/mcp.json`:

```json
{
  "servers": {
    "maple-vue": { "type": "http", "url": "https://maple.show/vue/mcp" }
  }
}
```

Other remote MCP clients can use the same URL. Enable the server and call `list_versions` to see which releases are available.

## Query your project's version

Ask your assistant to read the exact installed version of `@maple-design/ui-vue` from the consuming project or its lockfile. The remote server receives that value in the `version` argument. For example:

> Use Maple Vue MCP to read the English Select documentation for my installed version. Fetch the multiple-selection demo referenced on that page and return the Vue source and version.

## Find components and business examples

| Tool | Purpose |
| --- | --- |
| `list_versions` | List releases synced to the website |
| `search_practices` | Find official business practices by scenario or keyword; omit the query to list them |
| `get_practice` | Read the workflow, routes, Vue entry and its local dependency sources |
| `search_components` | Find component ids by name or documentation keyword |
| `get_component` | Read the component Markdown, API tables and demo references |
| `get_demo` | Read the complete Vue source using the page's exact `src` |

Pass the same `version` and `locale` to all lookup tools. The default locale is `zh-CN`; pass `en-US` for English. Results identify the snapshot version. Website links open the current documentation site.

Practice tools use authored pages in the requested release and language. Pass `locale: "en-US"` for the six English business scenarios in releases that include them. See [AI quick start](/en-US/ai/) for project instructions.

## Verify the connection and version

- **No tools or an HTML response**: Check that the client uses remote HTTP and connects to `https://maple.show/vue/mcp`. A connected client lists the six tools above.
- **Unavailable version**: Call `list_versions`. A missing snapshot returns an error.
- **A recently edited demo still shows old code**: Query the new release after publication and sync.
