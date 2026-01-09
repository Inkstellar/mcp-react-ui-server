# React UI Library MCP Server Documentation

## Introduction
This document provides a comprehensive guide to the React UI Library Model Context Protocol (MCP) server. This server is designed to facilitate the discovery, documentation, and usage of custom React UI components within AI-powered development environments. By exposing a set of well-defined tools, developers can leverage AI assistants to search for components, retrieve their documentation, generate code snippets, and receive recommendations based on specific use cases.

## Features
- **Search/Browse Components**: Easily find components by name, category, or keywords.
- **Component Documentation**: Access detailed information about component props, types, and descriptions.
- **Usage Examples**: View practical code examples for each component.
- **Code Generation**: Generate ready-to-use React code snippets with specified props and children.
- **Component Recommendations**: Get suggestions for components based on a natural language description of a use case.

## Installation and Setup

### Prerequisites
- Node.js (version 18 or higher)
- npm (Node Package Manager)
- TypeScript

### Steps
1. **Clone the repository (or create the project structure)**:
   ```bash
   git clone <repository-url>
   cd mcp-react-ui-server
   ```
   (If you are setting up manually, ensure you have the `src/`, `package.json`, and `tsconfig.json` files as provided in the implementation phase.)

2. **Install dependencies**:
   Navigate to the `mcp-react-ui-server` directory and install the required packages:
   ```bash
   npm install
   ```

3. **Build the server**:
   Compile the TypeScript code into JavaScript:
   ```bash
   npm run build
   ```

4. **Run the server**:
   The server can be run in development mode (with `ts-node`) or production mode (from `build` directory):
   ```bash
   # Development mode (requires ts-node)
   npm run dev

   # Production mode
   npm start
   ```
   The server will run on `stdio` and communicate via the Model Context Protocol.

## Available Tools

The MCP server exposes the following tools for interaction:

### 1. `search_components`
- **Description**: Searches for components by name, category, or description.
- **Arguments**:
  - `query` (string, **required**): The search term to find matching components.
  - `category` (string, *optional*): Filters the search results by a specific component category (e.g., 'Layout', 'Forms').
- **Returns**: A JSON array of `ComponentMetadata` objects for matching components.

### 2. `get_component_details`
- **Description**: Retrieves full documentation, including props and usage examples, for a specified component.
- **Arguments**:
  - `componentName` (string, **required**): The exact name of the component.
- **Returns**: A Markdown formatted string containing the component's description, a table of its props (name, type, required, default value, description), and code examples.

### 3. `generate_component_code`
- **Description**: Generates a React code snippet for a component with specified props and children.
- **Arguments**:
  - `componentName` (string, **required**): The name of the component for which to generate code.
  - `props` (object, *optional*): An object where keys are prop names and values are their desired values. String values should be passed as strings, other types (numbers, booleans, objects) will be stringified as JavaScript expressions.
  - `children` (string, *optional*): The content to be placed between the component's opening and closing tags.
- **Returns**: A string containing the generated React component code snippet in `tsx` format.

### 4. `recommend_components`
- **Description**: Provides recommendations for components based on a natural language description of a use case.
- **Arguments**:
  - `useCase` (string, **required**): A description of the desired functionality or UI pattern.
- **Returns**: A JSON array of `ComponentMetadata` objects for recommended components.

### 5. `list_all_components`
- **Description**: Lists the names of all available components in the library.
- **Arguments**: None.
- **Returns**: A comma-separated string of all component names.

## Integration with MCP Clients (e.g., Claude for Desktop)

To use this MCP server with an MCP-compatible client, you typically need to configure the client to connect to the server. For clients that support `stdio` transport, you would provide the command to run the server.

Example configuration for a client (e.g., in a `config.json` or similar file):

```json
{
  "react-ui-mcp-server": {
    "command": "node",
    "args": [
      "/path/to/your/mcp-react-ui-server/build/index.js"
    ]
  }
}
```

Replace `/path/to/your/mcp-react-ui-server/` with the actual absolute path to your server's directory.

Once configured, you can interact with the server's tools directly through your MCP client, for example:

- **To search for components**: "Search for components related to forms."
- **To get documentation**: "Show me the documentation for the Button component."
- **To generate code**: "Generate a Button component with variant secondary and size lg, with the text 'Submit'."
- **To get recommendations**: "I need a component to display a list of items with images and descriptions."

## Extending the Server

To add more components or update existing ones, you can modify the `sampleComponents` array in `src/index.ts` or implement a more dynamic component parsing mechanism (e.g., by reading from a local component library directory). The `Registry` class in `src/registry.ts` is designed to be extensible for different data sources.

## References
[1] Model Context Protocol. *Build an MCP server*. [https://modelcontextprotocol.io/docs/develop/build-server](https://modelcontextprotocol.io/docs/develop/build-server)
[2] azer/react-analyzer-mcp. *GitHub*. [https://github.com/azer/react-analyzer-mcp](https://github.com/azer/react-analyzer-mcp)
