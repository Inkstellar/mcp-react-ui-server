import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { Registry } from "./registry.js";
import { muiComponents } from "./mui-components.js";
const registry = new Registry(muiComponents);
const server = new Server({ name: "react-ui-mcp-server", version: "1.0.0" }, { capabilities: { tools: {} } });
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            { name: "search_components", description: "Search for components", inputSchema: { type: "object", properties: { query: { type: "string" }, category: { type: "string" } }, required: ["query"] } },
            { name: "get_component_details", description: "Get component documentation", inputSchema: { type: "object", properties: { componentName: { type: "string" } }, required: ["componentName"] } },
            { name: "generate_component_code", description: "Generate component code", inputSchema: { type: "object", properties: { componentName: { type: "string" }, props: { type: "object" }, children: { type: "string" } }, required: ["componentName"] } },
            { name: "recommend_components", description: "Suggest components by use case", inputSchema: { type: "object", properties: { useCase: { type: "string" } }, required: ["useCase"] } },
            { name: "list_all_components", description: "List all components", inputSchema: { type: "object", properties: {} } },
            { name: "generate_form_code", description: "Generate a complete form", inputSchema: { type: "object", properties: { fields: { type: "array", items: { type: "object", properties: { name: { type: "string" }, type: { type: "string" }, label: { type: "string" } } } }, submitLabel: { type: "string" } } } },
            { name: "generate_list_code", description: "Generate a list component", inputSchema: { type: "object", properties: { items: { type: "array", items: { type: "object", properties: { primary: { type: "string" }, secondary: { type: "string" } } } } } } },
            { name: "generate_dialog_code", description: "Generate a modal dialog", inputSchema: { type: "object", properties: { title: { type: "string" }, content: { type: "string" } }, required: ["title"] } },
            { name: "get_components_by_tag", description: "Get components by tag", inputSchema: { type: "object", properties: { tag: { type: "string" } }, required: ["tag"] } },
            { name: "get_components_by_category", description: "Get components by category", inputSchema: { type: "object", properties: { category: { type: "string" } }, required: ["category"] } },
            { name: "search_by_prop", description: "Find components by prop", inputSchema: { type: "object", properties: { propName: { type: "string" } }, required: ["propName"] } },
            { name: "get_component_comparison", description: "Compare two components", inputSchema: { type: "object", properties: { componentA: { type: "string" }, componentB: { type: "string" } }, required: ["componentA", "componentB"] } },
            { name: "get_best_practices", description: "Get best practices", inputSchema: { type: "object", properties: { componentName: { type: "string" } }, required: ["componentName"] } },
            { name: "get_accessibility_info", description: "Get accessibility info", inputSchema: { type: "object", properties: { componentName: { type: "string" } }, required: ["componentName"] } },
            { name: "get_common_patterns", description: "Get common patterns", inputSchema: { type: "object", properties: { componentName: { type: "string" } }, required: ["componentName"] } },
            { name: "get_theme_values", description: "Get MUI theme values", inputSchema: { type: "object", properties: { section: { type: "string" } } } },
            { name: "generate_theme_overrides", description: "Generate theme customization", inputSchema: { type: "object", properties: { primaryColor: { type: "string" }, secondaryColor: { type: "string" } } } },
            { name: "suggest_sx_props", description: "Suggest sx prop values", inputSchema: { type: "object", properties: { componentName: { type: "string" }, styleGoal: { type: "string" } }, required: ["componentName", "styleGoal"] } },
        ],
    };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        if (name === "search_components") {
            const { query, category } = z.object({ query: z.string(), category: z.string().optional() }).parse(args);
            return { content: [{ type: "text", text: JSON.stringify(registry.search(query, category), null, 2) }] };
        }
        if (name === "get_component_details") {
            const { componentName } = z.object({ componentName: z.string() }).parse(args);
            const component = registry.getComponent(componentName);
            if (!component)
                return { content: [{ type: "text", text: "Component not found." }], isError: true };
            const propsTable = component.props.map((p) => "| " + p.name + " | " + p.type + " | " + p.required + " | " + (p.defaultValue || "-") + " | " + p.description + " |").join("\n");
            const examples = component.examples.map((e) => "### " + e.title + "\n```tsx\n" + e.code + "\n```").join("\n\n");
            return { content: [{ type: "text", text: "# " + component.name + "\n\n" + component.description + "\n\n## Props\n| Prop | Type | Required | Default | Description |\n|------|------|----------|---------|-------------|\n" + propsTable + "\n\n## Examples\n" + examples }] };
        }
        if (name === "generate_component_code") {
            const { componentName, props, children } = z.object({ componentName: z.string(), props: z.record(z.string(), z.any()).optional(), children: z.string().optional() }).parse(args);
            const component = registry.getComponent(componentName);
            if (!component)
                return { content: [{ type: "text", text: "Component not found." }], isError: true };
            const propsString = props ? Object.entries(props).map(([k, v]) => k + "=\"" + v + "\"").join(" ") : "";
            const code = children ? "<" + componentName + " " + propsString + ">\n  " + children + "\n</" + componentName + ">" : "<" + componentName + " " + propsString + " />";
            return { content: [{ type: "text", text: "```tsx\n" + code + "\n```" }] };
        }
        if (name === "recommend_components") {
            const { useCase } = z.object({ useCase: z.string() }).parse(args);
            return { content: [{ type: "text", text: JSON.stringify(registry.recommend(useCase), null, 2) }] };
        }
        if (name === "list_all_components") {
            return { content: [{ type: "text", text: registry.listAll().join(", ") }] };
        }
        if (name === "generate_form_code") {
            const { fields, submitLabel } = z.object({ fields: z.array(z.object({ name: z.string(), type: z.string(), label: z.string() })), submitLabel: z.string().optional() }).parse(args);
            const code = "```tsx\nimport { TextField, Button, Box } from '@mui/material';\n\nfunction MyForm() {\n  return (\n    <Box component=\"form\" sx={{ p: 2 }}>\n" + fields.map(f => "      <TextField name=\"" + f.name + "\" label=\"" + f.label + "\" fullWidth sx={{ mb: 2 }} />").join("\n") + "\n      <Button variant=\"contained\">" + (submitLabel || "Submit") + "</Button>\n    </Box>\n  );\n}\n```";
            return { content: [{ type: "text", text: code }] };
        }
        if (name === "generate_list_code") {
            const { items } = z.object({ items: z.array(z.object({ primary: z.string(), secondary: z.string().optional() })) }).parse(args);
            const code = "```tsx\nimport { List, ListItem, ListItemText } from '@mui/material';\n\nfunction MyList() {\n  return (\n    <List>\n" + items.map(i => "      <ListItem><ListItemText primary=\"" + i.primary + "\" secondary=\"" + (i.secondary || "") + "\" /></ListItem>").join("\n") + "\n    </List>\n  );\n}\n```";
            return { content: [{ type: "text", text: code }] };
        }
        if (name === "generate_dialog_code") {
            const { title, content } = z.object({ title: z.string(), content: z.string() }).parse(args);
            const code = "```tsx\nimport { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';\n\nfunction MyDialog({ open, onClose }) {\n  return (\n    <Dialog open={open} onClose={onClose}>\n      <DialogTitle>" + title + "</DialogTitle>\n      <DialogContent>" + content + "</DialogContent>\n      <DialogActions>\n        <Button onClick={onClose}>Cancel</Button>\n        <Button variant=\"contained\">OK</Button>\n      </DialogActions>\n    </Dialog>\n  );\n}\n```";
            return { content: [{ type: "text", text: code }] };
        }
        if (name === "get_components_by_tag") {
            const { tag } = z.object({ tag: z.string() }).parse(args);
            const results = registry.getAll().filter(c => c.tags.includes(tag));
            return { content: [{ type: "text", text: JSON.stringify(results, null, 2) }] };
        }
        if (name === "get_components_by_category") {
            const { category } = z.object({ category: z.string() }).parse(args);
            const results = registry.getAll().filter(c => c.category === category);
            return { content: [{ type: "text", text: JSON.stringify(results, null, 2) }] };
        }
        if (name === "search_by_prop") {
            const { propName } = z.object({ propName: z.string() }).parse(args);
            const results = registry.getAll().filter(c => c.props.some(p => p.name === propName));
            return { content: [{ type: "text", text: JSON.stringify(results, null, 2) }] };
        }
        if (name === "get_component_comparison") {
            const { componentA, componentB } = z.object({ componentA: z.string(), componentB: z.string() }).parse(args);
            const a = registry.getComponent(componentA);
            const b = registry.getComponent(componentB);
            return { content: [{ type: "text", text: JSON.stringify({ [componentA]: a, [componentB]: b }, null, 2) }] };
        }
        if (name === "get_best_practices") {
            const { componentName } = z.object({ componentName: z.string() }).parse(args);
            const practices = { Button: "Use contained for primary, outlined for secondary.", TextField: "Use outlined variant for best accessibility.", Dialog: "Keep dialogs focused on one task.", Card: "Use Card for grouping related content." };
            return { content: [{ type: "text", text: practices[componentName] || "No specific practices documented." }] };
        }
        if (name === "get_accessibility_info") {
            const { componentName } = z.object({ componentName: z.string() }).parse(args);
            const info = { Button: "role='button', Enter key triggers click.", TextField: "Label automatically associated.", Dialog: "Traps focus automatically, ESC closes." };
            return { content: [{ type: "text", text: info[componentName] || "No specific accessibility info documented." }] };
        }
        if (name === "get_common_patterns") {
            const { componentName } = z.object({ componentName: z.string() }).parse(args);
            const patterns = { Button: "<Button variant='contained'>Save</Button>", TextField: "<TextField label='Name' />", Dialog: "<Dialog open={open}>...</Dialog>", Card: "<Card><CardContent/></Card>" };
            return { content: [{ type: "text", text: patterns[componentName] || "No patterns documented." }] };
        }
        if (name === "get_theme_values") {
            return { content: [{ type: "text", text: JSON.stringify({ colors: { primary: "#1976d2", secondary: "#9c27b0" }, spacing: 8, breakpoints: { xs: 0, sm: 600, md: 900 } }, null, 2) }] };
        }
        if (name === "generate_theme_overrides") {
            const { primaryColor, secondaryColor } = z.object({ primaryColor: z.string(), secondaryColor: z.string() }).parse(args);
            return { content: [{ type: "text", text: "```tsx\nimport { createTheme } from '@mui/material';\nconst theme = createTheme({\n  palette: {\n    primary: { main: '" + primaryColor + "' },\n    secondary: { main: '" + secondaryColor + "' },\n  },\n});\n```" }] };
        }
        if (name === "suggest_sx_props") {
            const { componentName, styleGoal } = z.object({ componentName: z.string(), styleGoal: z.string() }).parse(args);
            const suggestions = {
                Box: { padding: "sx={{ p: 2 }}", margin: "sx={{ m: 2 }}", color: "sx={{ color: 'primary.main' }}" },
                Button: { padding: "sx={{ px: 3, py: 1 }}", color: "sx={{ color: 'white' }}" },
                TextField: { margin: "sx={{ mb: 2 }}", width: "sx={{ width: '100%' }}" },
                Card: { elevation: "sx={{ boxShadow: 3 }}", padding: "sx={{ p: 3 }}" },
            };
            return { content: [{ type: "text", text: suggestions[componentName]?.[styleGoal] || "No suggestion available." }] };
        }
        throw new Error("Unknown tool: " + name);
    }
    catch (error) {
        return { content: [{ type: "text", text: "Error: " + (error instanceof Error ? error.message : String(error)) }], isError: true };
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("React UI MCP Server running on stdio");
}
main().catch((error) => { console.error("Server error:", error); process.exit(1); });
//# sourceMappingURL=index.js.map