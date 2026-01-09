import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function main() {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["build/index.js"],
  });

  const client = new Client(
    {
      name: "test-client",
      version: "1.0.0",
    },
    {
      capabilities: {},
    }
  );

  await client.connect(transport);

  // List tools
  console.log("Listing tools...");
  const tools = await client.listTools();
  console.log(JSON.stringify(tools, null, 2));

  // Test search_components
  console.log("\nTesting search_components('button')...");
  const searchResult = await client.callTool({
    name: "search_components",
    arguments: { query: "button" },
  });
  console.log(JSON.stringify(searchResult, null, 2));

  // Test get_component_details
  console.log("\nTesting get_component_details('Button')...");
  const detailsResult = await client.callTool({
    name: "get_component_details",
    arguments: { componentName: "Button" },
  });
  console.log(JSON.stringify(detailsResult, null, 2));

  // Test generate_component_code
  console.log("\nTesting generate_component_code('Button')...");
  const codeResult = await client.callTool({
    name: "generate_component_code",
    arguments: { 
      componentName: "Button",
      props: { variant: "secondary", size: "lg" },
      children: "Click Me"
    },
  });
  console.log(JSON.stringify(codeResult, null, 2));

  process.exit(0);
}

main().catch(console.error);
