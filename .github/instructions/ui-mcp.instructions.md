# MCP (Model Context Protocol) Servers Reference

This document provides comprehensive information about the MCP servers configured in this project and their available tools for AI agents to leverage for UI Design and User Experience.

# UI MCP Servers

## 1. Shadcn UI MCP Server: Comprehensive access to shadcn/ui v4 components, blocks, demos, and metadata.
### Tools
- `get_component` - Get component source code
- `get_component_demo` - Get component usage examples
- `list_components` - List all available components
- `list_blocks` - List all available blocks
- `get_component_metadata` - Get component dependencies and info
- `get_block` - Get complete block implementations (dashboard-01, calendar-01, etc.)
- `get_directory_structure` - Explore the shadcn/ui repository structure

## 2. OriginUI MCP Server: Search and install OriginUI components, with details fetched dynamically from the OriginUI JSON registry.
### Tools
- `search_components` - Search for OriginUI components by name, category, or tags.
- `get_component_details` - Get detailed information about a specific component.
- `list_components` - List all available components with basic information.
- `get_install_command` - Get the installation command for a specific component.
- `get_component_screeshot` - Get component screenshot/visual preview to help assess if it fits your project.
- `get_component_preview` - Get component preview with styling information and usage examples.

## 3. Kibo UI MCP Server: Kibo UI supports the Model Context Protocol (MCP) for model-driven development.
### Tools
- `get_component` - Provides information about a Kibo UI Component.
- `get_components` - Provides a list of Kibo UI components.

# Additional MCP Servers for project requirements

## 1. Playwright MCP Server: Browser automation capabilities using Playwright for web testing and interaction.
### Tools
- `browser_navigate` - Navigate to URLs
- `browser_click` - Click elements on pages
- `browser_type` - Type text into form fields
- `browser_snapshot` - Capture accessibility snapshots
- `browser_take_screenshot` - Take page screenshots
- `browser_evaluate` - Execute JavaScript on pages
- `browser_wait_for` - Wait for elements or time
- `browser_fill_form` - Fill multiple form fields
- `browser_file_upload` - Upload files
- `browser_handle_dialog` - Handle browser dialogs
- `browser_press_key` - Press keyboard keys
- `browser_select_option` - Select dropdown options
- `browser_drag` - Drag and drop operations
- `browser_hover` - Hover over elements
- `browser_resize` - Resize browser window
- `browser_close` - Close browser
- `browser_navigate_back` - Navigate back
- `browser_console_messages` - Get console output
- `browser_network_requests` - List network requests
- `browser_tabs` - Manage browser tabs (list, create, close, select)
- `browser_install` - Install required browsers
- `browser_mouse_click_xy` - Click at coordinates
- `browser_mouse_drag_xy` - Drag between coordinates
- `browser_mouse_move_xy` - Move mouse to coordinates
- `browser_pdf_save` - Save pages as PDF

## 2. Tavily MCP Server: Advanced web search, crawling, and data extraction capabilities.
### Tools
- `tavily_search` - Real-time web search with filtering options
- `tavily_extract` - Extract content from specific URLs
- `tavily_crawl` - Crawl multiple pages from websites
- `tavily_map` - Map and discover website structure

## 3. Sequential Thinking MCP Server: Provides structured thinking tools for complex problem-solving and analysis.
### Tools
- `sequential_thinking` - Dynamic problem-solving through structured thinking process
  - Break down complex problems into manageable steps
  - Revise and refine thoughts as understanding deepens
  - Branch into alternative reasoning paths
  - Adjust total thoughts dynamically
  - Generate and verify solution hypotheses
  - Support for revision and course correction
  - Context maintenance across multiple steps