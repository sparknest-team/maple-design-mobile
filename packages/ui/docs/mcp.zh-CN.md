# MCP 接入

在编程助手中添加远程 MCP 服务，地址填写 `https://maple.show/vue/mcp`，传输方式选择 **Streamable HTTP**。同一个地址提供各已收录版本的中英文组件 API、Vue 示例与 11 类移动端业务场景。也可查阅 [LLM 文档](/zh-CN/guide/llms/)、[中文文档索引](/llms.zh-CN.txt) 和 [移动端最佳实践](/zh-CN/practices/)。

## 配置客户端

**Cursor** 在项目的 `.cursor/mcp.json` 中添加服务：

```json
{
  "mcpServers": {
    "maple-vue": { "url": "https://maple.show/vue/mcp" }
  }
}
```

**VS Code** 在项目的 `.vscode/mcp.json` 中添加服务：

```json
{
  "servers": {
    "maple-vue": { "type": "http", "url": "https://maple.show/vue/mcp" }
  }
}
```

其他支持远程 MCP 的客户端可以直接填写上述 URL。启用后，先让助手调用 `list_versions`；返回的列表就是当前可查询的版本。

## 按项目版本查询

让助手从业务项目的实际安装结果或锁文件确定 `@maple-design/ui-vue` 的完整版本号，再把它作为 `version` 传入。远程服务通过请求参数识别版本。你可以这样问：

> 用 Maple Vue MCP 查我项目所用版本的 Select。读取中文文档，再读取其中的多选 demo，给我完整 Vue 源码并注明版本。

## 查找组件与业务示例

| 工具 | 用途 |
| --- | --- |
| `list_versions` | 查看已发布且官网已同步的版本 |
| `search_practices` | 按业务场景、标题或关键词找最佳实践；省略关键词可列出全部 |
| `get_practice` | 获取官方场景说明、路由、入口 Vue 文件及其本地依赖源码 |
| `search_components` | 按组件名或文档关键词搜索，获取组件 ID |
| `get_component` | 读取组件 Markdown、API 表和 demo 引用 |
| `get_demo` | 传入页面中的原始 `src`，读取完整 Vue 源码 |
| `generate_theme_from_seed` | 根据品牌色、明暗模式、圆角与密度种子生成满足对比度的 W3C DTCG / OKLCH `StyleVars` |

除 `list_versions` 和 `generate_theme_from_seed` 外，其余查询工具使用相同的 `version` 和 `locale`。语言默认为 `zh-CN`，英文指定 `en-US`。版本随查询结果返回；附带的官网页面链接用于浏览当前站点。

场景工具按请求版本与语言返回收录的官方实践；包含双语实践的版本可传 `locale: "en-US"` 查询 11 类英文移动业务场景指南与完整英文 Vue 示例。项目指引示例见 [AI 快速开始](/zh-CN/guide/ai/)。

## 验证连接与版本

- **工具列表为空，或客户端收到 HTML**：检查客户端使用的是远程 HTTP（Streamable HTTP）类型，且地址为 `https://maple.show/vue/mcp`。正确接入后可以看到上述工具。
- **版本不可用**：调用 `list_versions`。只有已生成并同步的发布快照可供查询；缺失版本会返回错误。
- **刚修改的示例仍显示旧代码**：官网按发布版本读取。新版发布并同步后，使用新版本号再次查询。
