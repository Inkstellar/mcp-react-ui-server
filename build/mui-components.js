// Comprehensive MUI Component Registry
export const muiComponents = [
    // BUTTON
    {
        name: "Button",
        description: "MUI Button component with various variants, sizes, and colors.",
        category: "Inputs",
        tags: ["button", "clickable", "action", "input"],
        props: [
            { name: "variant", type: "'contained' | 'outlined' | 'text'", required: false, description: "The variant to use", defaultValue: "'contained'" },
            { name: "size", type: "'small' | 'medium' | 'large'", required: false, description: "The size of the button", defaultValue: "'medium'" },
            { name: "color", type: "'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the button is disabled", defaultValue: "false" },
            { name: "onClick", type: "() => void", required: false, description: "Click handler" },
            { name: "startIcon", type: "ReactNode", required: false, description: "Icon element before the children" },
            { name: "endIcon", type: "ReactNode", required: false, description: "Icon element after the children" }
        ],
        examples: [
            { title: "Contained Primary", code: "<Button variant=\"contained\">Contained</Button>" },
            { title: "Outlined Secondary", code: "<Button variant=\"outlined\" color=\"secondary\">Outlined</Button>" },
            { title: "Large with Icon", code: "<Button variant=\"contained\" size=\"large\" startIcon={<AddIcon />}>Add Item</Button>" },
            { title: "Disabled", code: "<Button disabled>Disabled</Button>" }
        ]
    },
    // TEXT FIELD
    {
        name: "TextField",
        description: "MUI TextField component for collecting user input.",
        category: "Inputs",
        tags: ["input", "text", "form", "field", "typing"],
        props: [
            { name: "label", type: "string", required: false, description: "Label text" },
            { name: "variant", type: "'outlined' | 'filled' | 'standard'", required: false, description: "The variant to use", defaultValue: "'outlined'" },
            { name: "size", type: "'small' | 'medium'", required: false, description: "The size of the component", defaultValue: "'medium'" },
            { name: "color", type: "'primary' | 'secondary' | 'error'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "fullWidth", type: "boolean", required: false, description: "If true, the input takes up the full width", defaultValue: "false" },
            { name: "multiline", type: "boolean", required: false, description: "If true, renders a textarea", defaultValue: "false" },
            { name: "rows", type: "number", required: false, description: "Number of rows for multiline" },
            { name: "placeholder", type: "string", required: false, description: "Placeholder text" },
            { name: "type", type: "string", required: false, description: "HTML input type (email, password, etc.)" },
            { name: "error", type: "boolean", required: false, description: "If true, shows error styling", defaultValue: "false" },
            { name: "helperText", type: "string", required: false, description: "Helper text displayed below input" }
        ],
        examples: [
            { title: "Standard Input", code: "<TextField label=\"Enter your name\" />" },
            { title: "Outlined Full Width", code: "<TextField label=\"Email\" variant=\"outlined\" fullWidth />" },
            { title: "Password Field", code: "<TextField label=\"Password\" type=\"password\" />" },
            { title: "Multiline", code: "<TextField label=\"Message\" multiline rows={4} />" },
            { title: "With Error", code: "<TextField label=\"Email\" error helperText=\"Invalid email address\" />" }
        ]
    },
    // CARD
    {
        name: "Card",
        description: "MUI Card component for displaying content in a box format.",
        category: "Surfaces",
        tags: ["container", "box", "wrapper", "surface"],
        props: [
            { name: "raised", type: "boolean", required: false, description: "If true, the card is raised", defaultValue: "false" },
            { name: "variant", type: "'elevation' | 'outlined'", required: false, description: "The variant of the card", defaultValue: "'elevation'" },
            { name: "sx", type: "object", required: false, description: "Custom styles using sx prop" }
        ],
        examples: [
            { title: "Basic Card", code: "<Card><CardContent>Card Content</CardContent></Card>" },
            { title: "Outlined Card", code: "<Card variant=\"outlined\"><CardContent>Outlined Card</CardContent></Card>" },
            { title: "Raised Card", code: "<Card raised><CardContent>Raised Card</CardContent></Card>" }
        ]
    },
    // CARD CONTENT
    {
        name: "CardContent",
        description: "MUI CardContent component for the main content area of a card.",
        category: "Surfaces",
        tags: ["card", "content", "container"],
        props: [
            { name: "sx", type: "object", required: false, description: "Custom styles using sx prop" }
        ],
        examples: [
            { title: "Card Content", code: "<Card><CardContent>Main content here</CardContent></Card>" }
        ]
    },
    // CARD ACTIONS
    {
        name: "CardActions",
        description: "MUI CardActions component for card action buttons.",
        category: "Surfaces",
        tags: ["card", "actions", "buttons"],
        props: [
            { name: "disableSpacing", type: "boolean", required: false, description: "If true, removes spacing", defaultValue: "false" },
            { name: "sx", type: "object", required: false, description: "Custom styles using sx prop" }
        ],
        examples: [
            { title: "Card Actions", code: "<CardActions><Button>Cancel</Button><Button>Save</Button></CardActions>" }
        ]
    },
    // DIALOG
    {
        name: "Dialog",
        description: "MUI Dialog component for modal windows and overlays.",
        category: "Feedback",
        tags: ["modal", "popup", "overlay", "dialog", "alert"],
        props: [
            { name: "open", type: "boolean", required: true, description: "If true, the dialog is open" },
            { name: "onClose", type: "() => void", required: true, description: "Callback fired when the dialog closes" },
            { name: "title", type: "string", required: false, description: "Title of the dialog" },
            { name: "fullWidth", type: "boolean", required: false, description: "If true, dialog takes full width", defaultValue: "false" },
            { name: "maxWidth", type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", required: false, description: "Maximum width of the dialog" },
            { name: "scroll", type: "'body' | 'paper'", required: false, description: "Scroll behavior", defaultValue: "'body'" },
            { name: "children", type: "ReactNode", required: true, description: "Dialog content" }
        ],
        examples: [
            { title: "Basic Dialog", code: "<Dialog open={open} onClose={handleClose}><DialogTitle>Title</DialogTitle><DialogContent>Content</DialogContent></Dialog>" },
            { title: "With Actions", code: "<Dialog open={open} onClose={handleClose}><DialogTitle>Confirm</DialogTitle><DialogContent>Are you sure?</DialogContent><DialogActions><Button onClick={handleClose}>Cancel</Button><Button>Confirm</Button></DialogActions></Dialog>" }
        ]
    },
    // DIALOG TITLE
    {
        name: "DialogTitle",
        description: "MUI DialogTitle component for dialog header.",
        category: "Feedback",
        tags: ["dialog", "title", "header"],
        props: [
            { name: "onClose", type: "() => void", required: false, description: "Callback for close button" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Dialog Title", code: "<DialogTitle>Delete Item?</DialogTitle>" }
        ]
    },
    // DIALOG CONTENT
    {
        name: "DialogContent",
        description: "MUI DialogContent component for dialog body.",
        category: "Feedback",
        tags: ["dialog", "content", "body"],
        props: [
            { name: "dividers", type: "boolean", required: false, description: "If true, shows dividers", defaultValue: "false" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Dialog Content", code: "<DialogContent>This is the dialog content.</DialogContent>" }
        ]
    },
    // DIALOG ACTIONS
    {
        name: "DialogActions",
        description: "MUI DialogActions component for dialog action buttons.",
        category: "Feedback",
        tags: ["dialog", "actions", "buttons"],
        props: [
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Dialog Actions", code: "<DialogActions><Button>Cancel</Button><Button>OK</Button></DialogActions>" }
        ]
    },
    // APP BAR
    {
        name: "AppBar",
        description: "MUI AppBar component for top navigation and headers.",
        category: "Navigation",
        tags: ["header", "navigation", "top", "toolbar"],
        props: [
            { name: "position", type: "'fixed' | 'absolute' | 'sticky' | 'static' | 'relative'", required: false, description: "Position of the AppBar", defaultValue: "'static'" },
            { name: "color", type: "'default' | 'primary' | 'secondary' | 'inherit' | 'transparent'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "elevation", type: "number", required: false, description: "Elevation of the AppBar", defaultValue: "4" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Primary AppBar", code: "<AppBar position=\"fixed\"><Toolbar><Typography variant=\"h6\">App</Typography></Toolbar></AppBar>" },
            { title: "Transparent AppBar", code: "<AppBar position=\"static\" color=\"transparent\"><Toolbar>Title</Toolbar></AppBar>" }
        ]
    },
    // TOOLBAR
    {
        name: "Toolbar",
        description: "MUI Toolbar component for AppBar content.",
        category: "Navigation",
        tags: ["toolbar", "appbar", "actions"],
        props: [
            { name: "variant", type: "'regular' | 'dense'", required: false, description: "The variant to use", defaultValue: "'regular'" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Toolbar", code: "<Toolbar><Typography>Title</Typography><Box sx={{ flexGrow: 1 }} /><IconButton>User</IconButton></Toolbar>" }
        ]
    },
    // DRAWER
    {
        name: "Drawer",
        description: "MUI Drawer component for slide-out panels.",
        category: "Navigation",
        tags: ["drawer", "sidebar", "navigation", "panel"],
        props: [
            { name: "open", type: "boolean", required: true, description: "If true, the drawer is open" },
            { name: "onClose", type: "() => void", required: true, description: "Callback fired when the drawer closes" },
            { name: "variant", type: "'permanent' | 'persistent' | 'temporary'", required: false, description: "The variant of drawer", defaultValue: "'temporary'" },
            { name: "anchor", type: "'left' | 'right' | 'top' | 'bottom'", required: false, description: "Anchor of the drawer", defaultValue: "'left'" },
            { name: "width", type: "number | string", required: false, description: "Width of the drawer" },
            { name: "children", type: "ReactNode", required: true, description: "Drawer content" }
        ],
        examples: [
            { title: "Left Drawer", code: "<Drawer open={open} onClose={handleClose}>Sidebar Content</Drawer>" },
            { title: "Right Drawer", code: "<Drawer open={open} anchor=\"right\" onClose={handleClose}>Right Panel</Drawer>" }
        ]
    },
    // ICON BUTTON
    {
        name: "IconButton",
        description: "MUI IconButton component for icon-based actions.",
        category: "Inputs",
        tags: ["icon", "button", "clickable", "action"],
        props: [
            { name: "size", type: "'small' | 'medium' | 'large'", required: false, description: "The size of the button", defaultValue: "'medium'" },
            { name: "color", type: "'inherit' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'", required: false, description: "The color of the component" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the button is disabled", defaultValue: "false" },
            { name: "onClick", type: "() => void", required: false, description: "Click handler" },
            { name: "children", type: "ReactNode", required: true, description: "Icon element" }
        ],
        examples: [
            { title: "Icon Button", code: "<IconButton onClick={handleClick}><SearchIcon /></IconButton>" },
            { title: "Small Icon Button", code: "<IconButton size=\"small\"><DeleteIcon /></IconButton>" }
        ]
    },
    // CHECKBOX
    {
        name: "Checkbox",
        description: "MUI Checkbox component for boolean input.",
        category: "Inputs",
        tags: ["checkbox", "input", "boolean", "check", "form"],
        props: [
            { name: "checked", type: "boolean", required: false, description: "If true, the checkbox is checked" },
            { name: "onChange", type: "(event) => void", required: false, description: "Change event handler" },
            { name: "color", type: "'primary' | 'secondary' | 'error' | 'success' | 'info' | 'warning'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the checkbox is disabled", defaultValue: "false" },
            { name: "indeterminate", type: "boolean", required: false, description: "If true, the checkbox is indeterminate", defaultValue: "false" },
            { name: "label", type: "string", required: false, description: "Label for the checkbox" }
        ],
        examples: [
            { title: "Basic Checkbox", code: "<Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} />" },
            { title: "With Label", code: "<FormControlLabel control={<Checkbox />} label=\"I agree\" />" }
        ]
    },
    // RADIO
    {
        name: "Radio",
        description: "MUI Radio component for single selection from options.",
        category: "Inputs",
        tags: ["radio", "input", "selection", "form"],
        props: [
            { name: "checked", type: "boolean", required: false, description: "If true, the radio is checked" },
            { name: "onChange", type: "(event) => void", required: false, description: "Change event handler" },
            { name: "color", type: "'primary' | 'secondary' | 'error' | 'success' | 'info' | 'warning'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the radio is disabled", defaultValue: "false" },
            { name: "value", type: "any", required: false, description: "Value of the radio" }
        ],
        examples: [
            { title: "Radio Group", code: "<RadioGroup value={value} onChange={(e) => setValue(e.target.value)}><FormControlLabel value=\"A\" control={<Radio />} label=\"Option A\" /><FormControlLabel value=\"B\" control={<Radio />} label=\"Option B\" /></RadioGroup>" }
        ]
    },
    // SWITCH
    {
        name: "Switch",
        description: "MUI Switch component for toggling settings.",
        category: "Inputs",
        tags: ["switch", "toggle", "input", "boolean", "form"],
        props: [
            { name: "checked", type: "boolean", required: false, description: "If true, the switch is checked" },
            { name: "onChange", type: "(event) => void", required: false, description: "Change event handler" },
            { name: "color", type: "'primary' | 'secondary' | 'error' | 'success' | 'info' | 'warning'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the switch is disabled", defaultValue: "false" },
            { name: "size", type: "'small' | 'medium'", required: false, description: "The size of the component", defaultValue: "'medium'" },
            { name: "label", type: "string", required: false, description: "Label for the switch" }
        ],
        examples: [
            { title: "Basic Switch", code: "<Switch checked={checked} onChange={(e) => setChecked(e.target.checked)} />" },
            { title: "Small Switch", code: "<Switch size=\"small\" />" },
            { title: "With Label", code: "<FormControlLabel control={<Switch />} label=\"Enable feature\" />" }
        ]
    },
    // SELECT
    {
        name: "Select",
        description: "MUI Select component for dropdown selection.",
        category: "Inputs",
        tags: ["select", "dropdown", "input", "menu", "form"],
        props: [
            { name: "value", type: "any", required: false, description: "The value of the select" },
            { name: "onChange", type: "(event) => void", required: false, description: "Change event handler" },
            { name: "label", type: "string", required: false, description: "Label for the select" },
            { name: "variant", type: "'outlined' | 'filled' | 'standard'", required: false, description: "The variant to use", defaultValue: "'outlined'" },
            { name: "fullWidth", type: "boolean", required: false, description: "If true, takes full width", defaultValue: "false" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the select is disabled", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "MenuItem elements" }
        ],
        examples: [
            { title: "Basic Select", code: "<Select value={age} onChange={handleChange}><MenuItem value={10}>Ten</MenuItem><MenuItem value={20}>Twenty</MenuItem></Select>" },
            { title: "Full Width Select", code: "<Select value={value} onChange={handleChange} fullWidth label=\"Category\"><MenuItem value=\"A\">Option A</MenuItem></Select>" }
        ]
    },
    // MENU ITEM
    {
        name: "MenuItem",
        description: "MUI MenuItem component for select and menu options.",
        category: "Inputs",
        tags: ["menu", "item", "select", "option", "dropdown"],
        props: [
            { name: "value", type: "any", required: false, description: "The value of the menu item" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the item is disabled", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "Item content" }
        ],
        examples: [
            { title: "Menu Item", code: "<MenuItem value={10}>Ten</MenuItem>" }
        ]
    },
    // ALERT
    {
        name: "Alert",
        description: "MUI Alert component for displaying notifications.",
        category: "Feedback",
        tags: ["alert", "notification", "message", "warning", "error", "info", "success"],
        props: [
            { name: "severity", type: "'error' | 'warning' | 'info' | 'success'", required: false, description: "The severity of the alert", defaultValue: "'info'" },
            { name: "variant", type: "'filled' | 'outlined' | 'standard'", required: false, description: "The variant of the alert", defaultValue: "'filled'" },
            { name: "onClose", type: "() => void", required: false, description: "Callback fired when close button is clicked" },
            { name: "title", type: "string", required: false, description: "Title of the alert" },
            { name: "children", type: "ReactNode", required: false, description: "Alert content" }
        ],
        examples: [
            { title: "Info Alert", code: "<Alert severity=\"info\">This is an info message</Alert>" },
            { title: "Success Alert", code: "<Alert severity=\"success\">Operation successful!</Alert>" },
            { title: "Error Alert", code: "<Alert severity=\"error\" onClose={handleClose}>Something went wrong</Alert>" },
            { title: "Warning Alert", code: "<Alert severity=\"warning\" variant=\"outlined\">Warning message</Alert>" }
        ]
    },
    // SNACKBAR
    {
        name: "Snackbar",
        description: "MUI Snackbar component for temporary notifications.",
        category: "Feedback",
        tags: ["snackbar", "toast", "notification", "popup", "message"],
        props: [
            { name: "open", type: "boolean", required: true, description: "If true, the snackbar is open" },
            { name: "onClose", type: "() => void", required: true, description: "Callback fired when the snackbar closes" },
            { name: "message", type: "ReactNode", required: false, description: "The message to display" },
            { name: "autoHideDuration", type: "number", required: false, description: "Duration before auto-hide in ms", defaultValue: "6000" },
            { name: "anchorOrigin", type: "object", required: false, description: "Anchor origin position", defaultValue: "{ vertical: 'bottom', horizontal: 'center' }" },
            { name: "children", type: "ReactNode", required: false, description: "SnackbarContent to display" }
        ],
        examples: [
            { title: "Basic Snackbar", code: "<Snackbar open={open} onClose={handleClose} message=\"Operation complete\" />" },
            { title: "Auto-hide Snackbar", code: "<Snackbar open={open} autoHideDuration={4000} onClose={handleClose} message=\"Saved!\" />" }
        ]
    },
    // TYPOGRAPHY
    {
        name: "Typography",
        description: "MUI Typography component for text rendering.",
        category: "Data Display",
        tags: ["typography", "text", "heading", "label", "font"],
        props: [
            { name: "variant", type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2' | 'caption' | 'overline'", required: false, description: "The variant of the typography", defaultValue: "'body1'" },
            { name: "component", type: "string", required: false, description: "The component to render as" },
            { name: "align", type: "'left' | 'center' | 'right' | 'justify'", required: false, description: "Text alignment", defaultValue: "'left'" },
            { name: "color", type: "'initial' | 'inherit' | 'primary' | 'secondary' | 'error' | 'textPrimary' | 'textSecondary'", required: false, description: "Text color" },
            { name: "gutterBottom", type: "boolean", required: false, description: "Add bottom margin", defaultValue: "false" },
            { name: "noWrap", type: "boolean", required: false, description: "Disable text wrapping", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "Text content" }
        ],
        examples: [
            { title: "Heading", code: "<Typography variant=\"h4\">Title</Typography>" },
            { title: "Subtitle", code: "<Typography variant=\"subtitle1\" color=\"textSecondary\">Subtitle text</Typography>" },
            { title: "Body Text", code: "<Typography variant=\"body1\">This is body text.</Typography>" },
            { title: "Caption", code: "<Typography variant=\"caption\">Caption text</Typography>" }
        ]
    },
    // CHIP
    {
        name: "Chip",
        description: "MUI Chip component for tags and selections.",
        category: "Data Display",
        tags: ["chip", "tag", "badge", "label", "token"],
        props: [
            { name: "label", type: "string", required: true, description: "The content of the chip" },
            { name: "variant", type: "'filled' | 'outlined'", required: false, description: "The variant of the chip", defaultValue: "'filled'" },
            { name: "color", type: "'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'", required: false, description: "The color of the chip", defaultValue: "'default'" },
            { name: "size", type: "'small' | 'medium'", required: false, description: "The size of the chip", defaultValue: "'medium'" },
            { name: "onDelete", type: "() => void", required: false, description: "Callback fired when delete icon is clicked" },
            { name: "onClick", type: "() => void", required: false, description: "Click handler" },
            { name: "icon", type: "ReactNode", required: false, description: "Icon element before the label" }
        ],
        examples: [
            { title: "Basic Chip", code: "<Chip label=\"Basic Chip\" />" },
            { title: "Outlined Chip", code: "<Chip label=\"Outlined\" variant=\"outlined\" />" },
            { title: "Deletable Chip", code: "<Chip label=\"Deletable\" onDelete={handleDelete} />" },
            { title: "Clickable Chip", code: "<Chip label=\"Clickable\" onClick={handleClick} />" }
        ]
    },
    // AVATAR
    {
        name: "Avatar",
        description: "MUI Avatar component for displaying user images or initials.",
        category: "Data Display",
        tags: ["avatar", "image", "user", "profile", "photo"],
        props: [
            { name: "src", type: "string", required: false, description: "Image source URL" },
            { name: "alt", type: "string", required: false, description: "Alt text for image" },
            { name: "children", type: "ReactNode", required: false, description: "Fallback content (initials)" },
            { name: "variant", type: "'circular' | 'rounded' | 'square'", required: false, description: "The shape of the avatar", defaultValue: "'circular'" },
            { name: "size", type: "number | 'small' | 'medium' | 'large'", required: false, description: "The size of the avatar" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Image Avatar", code: "<Avatar src=\"/user.jpg\" alt=\"John Doe\" />" },
            { title: "Initials Avatar", code: "<Avatar>JD</Avatar>" },
            { title: "Small Avatar", code: "<Avatar src=\"img.jpg\" alt=\"User\" sx={{ width: 32, height: 32 }} />" }
        ]
    },
    // BADGE
    {
        name: "Badge",
        description: "MUI Badge component for displaying counts or indicators.",
        category: "Data Display",
        tags: ["badge", "count", "notification", "indicator", "number"],
        props: [
            { name: "badgeContent", type: "ReactNode", required: false, description: "Content to render as badge" },
            { name: "color", type: "'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | 'default'", required: false, description: "The color of the badge", defaultValue: "'primary'" },
            { name: "variant", type: "'dot' | 'standard'", required: false, description: "The variant of the badge", defaultValue: "'standard'" },
            { name: "max", type: "number", required: false, description: "Max value to display", defaultValue: "99" },
            { name: "children", type: "ReactNode", required: true, description: "Element to wrap with badge" }
        ],
        examples: [
            { title: "Basic Badge", code: "<Badge badgeContent={4}><MailIcon /></Badge>" },
            { title: "Max Value Badge", code: "<Badge badgeContent={100} max={99}><Notifications /></Badge>" },
            { title: "Dot Badge", code: "<Badge variant=\"dot\" color=\"error\"><FiberManualRecord /></Badge>" }
        ]
    },
    // LIST
    {
        name: "List",
        description: "MUI List component for displaying a series of items.",
        category: "Data Display",
        tags: ["list", "items", "navigation", "menu", "ul"],
        props: [
            { name: "dense", type: "boolean", required: false, description: "If true, compact spacing", defaultValue: "false" },
            { name: "subheader", type: "ReactNode", required: false, description: "Subheader for the list" },
            { name: "children", type: "ReactNode", required: true, description: "ListItem elements" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Basic List", code: "<List><ListItem><ListItemText primary=\"Item 1\" /></ListItem><ListItem><ListItemText primary=\"Item 2\" /></ListItem></List>" },
            { title: "Dense List", code: "<List dense>{items}</List>" }
        ]
    },
    // LIST ITEM
    {
        name: "ListItem",
        description: "MUI ListItem component for individual list items.",
        category: "Data Display",
        tags: ["list", "item", "li", "row"],
        props: [
            { name: "button", type: "boolean", required: false, description: "If true, makes the item clickable", defaultValue: "false" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the item is disabled", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "Item content" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "List Item", code: "<ListItem>Single Item</ListItem>" },
            { title: "Clickable List Item", code: "<ListItem button onClick={handleClick}><ListItemText primary=\"Click me\" /></ListItem>" }
        ]
    },
    // LIST ITEM TEXT
    {
        name: "ListItemText",
        description: "MUI ListItemText component for list item text content.",
        category: "Data Display",
        tags: ["list", "text", "item", "label"],
        props: [
            { name: "primary", type: "ReactNode", required: false, description: "Primary text content" },
            { name: "secondary", type: "ReactNode", required: false, description: "Secondary text content" },
            { name: "inset", type: "boolean", required: false, description: "If true, adds left padding", defaultValue: "false" }
        ],
        examples: [
            { title: "List Item Text", code: "<ListItemText primary=\"Primary text\" secondary=\"Secondary text\" />" }
        ]
    },
    // LIST ITEM ICON
    {
        name: "ListItemIcon",
        description: "MUI ListItemIcon component for icons in list items.",
        category: "Data Display",
        tags: ["list", "icon", "item", "leading"],
        props: [
            { name: "children", type: "ReactNode", required: true, description: "Icon element" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "List Item Icon", code: "<ListItem><ListItemIcon><InboxIcon /></ListItemIcon><ListItemText>Inbox</ListItemText></ListItem>" }
        ]
    },
    // PAPER
    {
        name: "Paper",
        description: "MUI Paper component for creating elevated or outlined surfaces.",
        category: "Surfaces",
        tags: ["paper", "surface", "card", "box", "elevation"],
        props: [
            { name: "elevation", type: "number", required: false, description: "Shadow depth (0-24)", defaultValue: "1" },
            { name: "variant", type: "'elevation' | 'outlined'", required: false, description: "The variant of the paper", defaultValue: "'elevation'" },
            { name: "square", type: "boolean", required: false, description: "If true, removes border radius", defaultValue: "false" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Elevated Paper", code: "<Paper elevation={3}>Content</Paper>" },
            { title: "Outlined Paper", code: "<Paper variant=\"outlined\">Outlined Content</Paper>" }
        ]
    },
    // BOX
    {
        name: "Box",
        description: "MUI Box component for layout and styling.",
        category: "Layout",
        tags: ["box", "container", "layout", "div", "wrapper"],
        props: [
            { name: "component", type: "string", required: false, description: "The component to render as", defaultValue: "'div'" },
            { name: "sx", type: "object", required: false, description: "System prop for custom styles" },
            { name: "children", type: "ReactNode", required: false, description: "Content" }
        ],
        examples: [
            { title: "Basic Box", code: "<Box sx={{ p: 2, bgcolor: 'background.paper' }}>Content</Box>" },
            { title: "Flex Box", code: "<Box sx={{ display: 'flex', gap: 2 }}><Box>Item 1</Box><Box>Item 2</Box></Box>" }
        ]
    },
    // CONTAINER
    {
        name: "Container",
        description: "MUI Container component for responsive layout.",
        category: "Layout",
        tags: ["container", "layout", "wrapper", "responsive", "centered"],
        props: [
            { name: "maxWidth", type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | false", required: false, description: "Maximum width of the container", defaultValue: "'md'" },
            { name: "fixed", type: "boolean", required: false, description: "If true, uses fixed width breakpoints", defaultValue: "false" },
            { name: "sx", type: "object", required: false, description: "Custom styles" },
            { name: "children", type: "ReactNode", required: false, description: "Content" }
        ],
        examples: [
            { title: "Basic Container", code: "<Container><main>Content</main></Container>" },
            { title: "Full Width Container", code: "<Container maxWidth=\"lg\"><MainContent /></Container>" }
        ]
    },
    // STACK
    {
        name: "Stack",
        description: "MUI Stack component for one-dimensional layouts.",
        category: "Layout",
        tags: ["stack", "layout", "flex", "spacing", "container"],
        props: [
            { name: "direction", type: "'row' | 'row-reverse' | 'column' | 'column-reverse'", required: false, description: "The direction of the stack", defaultValue: "'column'" },
            { name: "spacing", type: "number", required: false, description: "Space between items", defaultValue: "2" },
            { name: "justifyContent", type: "string", required: false, description: "Justify content alignment" },
            { name: "alignItems", type: "string", required: false, description: "Align items alignment" },
            { name: "sx", type: "object", required: false, description: "Custom styles" },
            { name: "children", type: "ReactNode", required: true, description: "Stack items" }
        ],
        examples: [
            { title: "Vertical Stack", code: "<Stack spacing={2}><Item>1</Item><Item>2</Item><Item>3</Item></Stack>" },
            { title: "Horizontal Stack", code: "<Stack direction=\"row\" spacing={2}><Button>One</Button><Button>Two</Button></Stack>" }
        ]
    },
    // GRID (v2)
    {
        name: "Grid",
        description: "MUI Grid component for two-dimensional layouts.",
        category: "Layout",
        tags: ["grid", "layout", "responsive", "columns", "container"],
        props: [
            { name: "container", type: "boolean", required: false, description: "If true, creates a grid container", defaultValue: "false" },
            { name: "spacing", type: "number", required: false, description: "Space between grid items", defaultValue: "2" },
            { name: "size", type: "number | object", required: false, description: "Size of the grid item (1-12) or responsive object" },
            { name: "xs", type: "number | 'auto'", required: false, description: "Extra small breakpoint size" },
            { name: "sm", type: "number | 'auto'", required: false, description: "Small breakpoint size" },
            { name: "md", type: "number | 'auto'", required: false, description: "Medium breakpoint size" },
            { name: "lg", type: "number | 'auto'", required: false, description: "Large breakpoint size" },
            { name: "sx", type: "object", required: false, description: "Custom styles" },
            { name: "children", type: "ReactNode", required: false, description: "Grid items" }
        ],
        examples: [
            { title: "Basic Grid", code: "<Grid container spacing={2}><Grid size={6}><Item>1</Item></Grid><Grid size={6}><Item>2</Item></Grid></Grid>" },
            { title: "Responsive Grid", code: "<Grid container spacing={2}><Grid size={{ xs: 12, md: 6 }}>Item</Grid></Grid>" }
        ]
    },
    // FORM CONTROL
    {
        name: "FormControl",
        description: "MUI FormControl component for form input context.",
        category: "Inputs",
        tags: ["form", "control", "input", "context", "wrapper"],
        props: [
            { name: "fullWidth", type: "boolean", required: false, description: "If true, takes full width", defaultValue: "false" },
            { name: "variant", type: "'outlined' | 'filled' | 'standard'", required: false, description: "The variant of the form control" },
            { name: "size", type: "'small' | 'medium'", required: false, description: "The size of the component" },
            { name: "children", type: "ReactNode", required: true, description: "Form control elements" }
        ],
        examples: [
            { title: "Form Control", code: "<FormControl fullWidth><InputLabel>Name</InputLabel><Select><MenuItem value=\"\"><em>None</em></MenuItem></Select></FormControl>" }
        ]
    },
    // FORM CONTROL LABEL
    {
        name: "FormControlLabel",
        description: "MUI FormControlLabel component for label-input associations.",
        category: "Inputs",
        tags: ["form", "label", "control", "input", "checkbox", "switch", "radio"],
        props: [
            { name: "control", type: "ReactNode", required: true, description: "The input component" },
            { name: "label", type: "ReactNode", required: false, description: "The label text" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the label is disabled", defaultValue: "false" }
        ],
        examples: [
            { title: "Form Control Label", code: "<FormControlLabel control={<Checkbox />} label=\"I agree to the terms\" />" }
        ]
    },
    // INPUT LABEL
    {
        name: "InputLabel",
        description: "MUI InputLabel component for form input labels.",
        category: "Inputs",
        tags: ["input", "label", "form", "textfield"],
        props: [
            { name: "children", type: "ReactNode", required: true, description: "Label content" },
            { name: "shrink", type: "boolean", required: false, description: "If true, shrinks the label" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Input Label", code: "<InputLabel>Name</InputLabel>" }
        ]
    },
    // INPUT ADORNMENT
    {
        name: "InputAdornment",
        description: "MUI InputAdornment for input prefixes and suffixes.",
        category: "Inputs",
        tags: ["input", "adornment", "prefix", "suffix", "icon", "textfield"],
        props: [
            { name: "position", type: "'start' | 'end'", required: false, description: "Position of the adornment", defaultValue: "'start'" },
            { name: "disablePointerEvents", type: "boolean", required: false, description: "If true, disables pointer events", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "Adornment content" }
        ],
        examples: [
            { title: "Input with Prefix", code: "<TextField InputProps={{ startAdornment: <InputAdornment position=\"start\">$</InputAdornment> }} />" },
            { title: "Input with Suffix", code: "<TextField InputProps={{ endAdornment: <InputAdornment position=\"end\">kg</InputAdornment> }} />" }
        ]
    },
    // TABS
    {
        name: "Tabs",
        description: "MUI Tabs component for tabbed navigation.",
        category: "Navigation",
        tags: ["tabs", "navigation", "tab", "pane", "container"],
        props: [
            { name: "value", type: "number | string", required: false, description: "The currently selected tab value" },
            { name: "onChange", type: "(event, value) => void", required: false, description: "Callback fired when tab changes" },
            { name: "variant", type: "'standard' | 'scrollable' | 'fullWidth'", required: false, description: "The variant of the tabs" },
            { name: "orientation", type: "'horizontal' | 'vertical'", required: false, description: "The orientation of the tabs", defaultValue: "'horizontal'" },
            { name: "children", type: "ReactNode", required: true, description: "Tab elements" }
        ],
        examples: [
            { title: "Basic Tabs", code: "<Tabs value={value} onChange={(e, v) => setValue(v)}><Tab label=\"Tab 1\" /><Tab label=\"Tab 2\" /></Tabs>" },
            { title: "Scrollable Tabs", code: "<Tabs variant=\"scrollable\" scrollButtons><Tab label=\"Tab 1\" /><Tab label=\"Tab 2\" /></Tabs>" }
        ]
    },
    // TAB
    {
        name: "Tab",
        description: "MUI Tab component for individual tabs.",
        category: "Navigation",
        tags: ["tab", "navigation", "button", "link"],
        props: [
            { name: "value", type: "number | string", required: false, description: "The value of the tab" },
            { name: "label", type: "ReactNode", required: false, description: "The label of the tab" },
            { name: "icon", type: "ReactNode", required: false, description: "Icon element" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the tab is disabled", defaultValue: "false" }
        ],
        examples: [
            { title: "Tab with Label", code: "<Tab label=\"Tab 1\" />" },
            { title: "Tab with Icon", code: "<Tab icon={<SettingsIcon />} />" }
        ]
    },
    // TAB PANEL (for use with Tabs)
    {
        name: "TabPanel",
        description: "MUI TabPanel component for tab content containers.",
        category: "Navigation",
        tags: ["tab", "panel", "content", "container"],
        props: [
            { name: "value", type: "number | string", required: true, description: "Current tab value" },
            { name: "index", type: "number | string", required: true, description: "This panel's index" },
            { name: "children", type: "ReactNode", required: true, description: "Panel content" }
        ],
        examples: [
            { title: "Tab Panel", code: "<TabPanel value={value} index={0}>Tab 1 Content</TabPanel>" }
        ]
    },
    // BREADCRUMBS
    {
        name: "Breadcrumbs",
        description: "MUI Breadcrumbs component for navigation hierarchy.",
        category: "Navigation",
        tags: ["breadcrumbs", "navigation", "crumbs", "path", "hierarchy"],
        props: [
            { name: "separator", type: "ReactNode", required: false, description: "Custom separator", defaultValue: "'/'" },
            { name: "maxItems", type: "number", required: false, description: "Max items to show", defaultValue: "8" },
            { name: "children", type: "ReactNode", required: true, description: "Breadcrumb elements" }
        ],
        examples: [
            { title: "Basic Breadcrumbs", code: "<Breadcrumbs><Link underline=\"hover\" color=\"inherit\" href=\"/\">Home</Link><Link underline=\"hover\" color=\"inherit\" href=\"/docs\">Docs</Link><Typography color=\"text.primary\">Breadcrumbs</Typography></Breadcrumbs>" }
        ]
    },
    // LINK
    {
        name: "Link",
        description: "MUI Link component for navigation links.",
        category: "Navigation",
        tags: ["link", "anchor", "href", "navigation", "url"],
        props: [
            { name: "href", type: "string", required: false, description: "The URL to link to" },
            { name: "underline", type: "'none' | 'hover' | 'always'", required: false, description: "Underline style", defaultValue: "'hover'" },
            { name: "color", type: "string", required: false, description: "The color of the link" },
            { name: "variant", type: "string", required: false, description: "Typography variant" },
            { name: "children", type: "ReactNode", required: true, description: "Link content" }
        ],
        examples: [
            { title: "Basic Link", code: "<Link href=\"/docs\">Documentation</Link>" },
            { title: "Always Underlined", code: "<Link href=\"/\" underline=\"always\">Always Underlined</Link>" }
        ]
    },
    // TABLE
    {
        name: "Table",
        description: "MUI Table component for displaying data in rows and columns.",
        category: "Data Display",
        tags: ["table", "data", "grid", "rows", "columns", "spreadsheet"],
        props: [
            { name: "size", type: "'small' | 'medium'", required: false, description: "The size of the table" },
            { name: "children", type: "ReactNode", required: true, description: "Table elements (TableHead, TableBody, etc.)" }
        ],
        examples: [
            { title: "Basic Table", code: "<Table><TableHead><TableRow><TableCell>Dessert (100g serving)</TableCell><TableCell align=\"right\">Calories</TableCell></TableRow></TableHead><TableBody><TableRow><TableCell>Frozen yogurt</TableCell><TableCell align=\"right\">200</TableCell></TableRow></TableBody></Table>" }
        ]
    },
    // TABLE CONTAINER
    {
        name: "TableContainer",
        description: "MUI TableContainer component for wrapping Table.",
        category: "Data Display",
        tags: ["table", "container", "wrapper", "data"],
        props: [
            { name: "component", type: "ReactNode", required: false, description: "The component to render as" },
            { name: "children", type: "ReactNode", required: true, description: "Table element" }
        ],
        examples: [
            { title: "Table Container", code: "<TableContainer component={Paper}><Table>...</Table></TableContainer>" }
        ]
    },
    // TABLE HEAD
    {
        name: "TableHead",
        description: "MUI TableHead component for table header rows.",
        category: "Data Display",
        tags: ["table", "head", "header", "row", "data"],
        props: [
            { name: "children", type: "ReactNode", required: true, description: "TableRow elements" }
        ],
        examples: [
            { title: "Table Head", code: "<TableHead><TableRow><TableCell>Header 1</TableCell></TableRow></TableHead>" }
        ]
    },
    // TABLE BODY
    {
        name: "TableBody",
        description: "MUI TableBody component for table body rows.",
        category: "Data Display",
        tags: ["table", "body", "row", "data"],
        props: [
            { name: "children", type: "ReactNode", required: true, description: "TableRow elements" }
        ],
        examples: [
            { title: "Table Body", code: "<TableBody><TableRow><TableCell>Data 1</TableCell></TableRow></TableBody>" }
        ]
    },
    // TABLE ROW
    {
        name: "TableRow",
        description: "MUI TableRow component for table rows.",
        category: "Data Display",
        tags: ["table", "row", "tr", "data"],
        props: [
            { name: "hover", type: "boolean", required: false, description: "If true, row highlights on hover", defaultValue: "false" },
            { name: "selected", type: "boolean", required: false, description: "If true, row is selected", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "TableCell elements" }
        ],
        examples: [
            { title: "Table Row", code: "<TableRow><TableCell>Cell 1</TableCell><TableCell>Cell 2</TableCell></TableRow>" }
        ]
    },
    // TABLE CELL
    {
        name: "TableCell",
        description: "MUI TableCell component for table cells.",
        category: "Data Display",
        tags: ["table", "cell", "td", "th", "data"],
        props: [
            { name: "align", type: "'left' | 'center' | 'right'", required: false, description: "Text alignment", defaultValue: "'left'" },
            { name: "scope", type: "string", required: false, description: "Scope attribute for th elements" },
            { name: "colSpan", type: "number", required: false, description: "Number of columns to span" },
            { name: "rowSpan", type: "number", required: false, description: "Number of rows to span" },
            { name: "children", type: "ReactNode", required: true, description: "Cell content" }
        ],
        examples: [
            { title: "Table Cell", code: "<TableCell>Cell Content</TableCell>" },
            { title: "Aligned Cell", code: "<TableCell align=\"right\">Value</TableCell>" }
        ]
    },
    // LINEAR PROGRESS
    {
        name: "LinearProgress",
        description: "MUI LinearProgress component for displaying progress.",
        category: "Feedback",
        tags: ["progress", "loading", "linear", "bar", "indicator"],
        props: [
            { name: "variant", type: "'determinate' | 'indeterminate' | 'query' | 'buffer'", required: false, description: "The variant of the progress", defaultValue: "'indeterminate'" },
            { name: "value", type: "number", required: false, description: "Value of the progress (0-100)" },
            { name: "color", type: "'primary' | 'secondary'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "buffer", type: "number", required: false, description: "Buffer value for buffer variant" }
        ],
        examples: [
            { title: "Indeterminate Progress", code: "<LinearProgress />" },
            { title: "Determinate Progress", code: "<LinearProgress variant=\"determinate\" value={50} />" }
        ]
    },
    // CIRCULAR PROGRESS
    {
        name: "CircularProgress",
        description: "MUI CircularProgress component for displaying progress.",
        category: "Feedback",
        tags: ["progress", "loading", "circular", "spinner", "indicator"],
        props: [
            { name: "variant", type: "'determinate' | 'indeterminate'", required: false, description: "The variant of the progress", defaultValue: "'indeterminate'" },
            { name: "value", type: "number", required: false, description: "Value of the progress (0-100)" },
            { name: "size", type: "number", required: false, description: "Size of the progress in pixels" },
            { name: "color", type: "'primary' | 'secondary'", required: false, description: "The color of the component", defaultValue: "'primary'" }
        ],
        examples: [
            { title: "Indeterminate Circular", code: "<CircularProgress />" },
            { title: "Sized Circular", code: "<CircularProgress size={48} />" }
        ]
    },
    // SLIDER
    {
        name: "Slider",
        description: "MUI Slider component for selecting a value from a range.",
        category: "Inputs",
        tags: ["slider", "range", "input", "form", "select"],
        props: [
            { name: "value", type: "number", required: false, description: "The current value" },
            { name: "onChange", type: "(event, value) => void", required: false, description: "Change event handler" },
            { name: "min", type: "number", required: false, description: "Minimum value", defaultValue: "0" },
            { name: "max", type: "number", required: false, description: "Maximum value", defaultValue: "100" },
            { name: "step", type: "number", required: false, description: "Step value" },
            { name: "marks", type: "boolean", required: false, description: "If true, shows marks", defaultValue: "false" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the slider is disabled", defaultValue: "false" }
        ],
        examples: [
            { title: "Basic Slider", code: "<Slider value={50} onChange={(e, v) => setValue(v)} />" },
            { title: "Range Slider", code: "<Slider value={[20, 50]} onChange={handleRangeChange} />" }
        ]
    },
    // TOOLTIP
    {
        name: "Tooltip",
        description: "MUI Tooltip component for displaying information on hover.",
        category: "Data Display",
        tags: ["tooltip", "hover", "popover", "info", "help"],
        props: [
            { name: "title", type: "ReactNode", required: true, description: "Tooltip content" },
            { name: "placement", type: "'bottom' | 'top' | 'left' | 'right'", required: false, description: "Placement of the tooltip", defaultValue: "'bottom'" },
            { name: "arrow", type: "boolean", required: false, description: "If true, shows an arrow", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "Element to wrap" }
        ],
        examples: [
            { title: "Basic Tooltip", code: "<Tooltip title=\"Delete item\"><IconButton><DeleteIcon /></IconButton></Tooltip>" },
            { title: "Arrow Tooltip", code: "<Tooltip title=\"Info\" arrow><IconButton><InfoIcon /></IconButton></Tooltip>" }
        ]
    },
    // DIVIDER
    {
        name: "Divider",
        description: "MUI Divider component for separating content.",
        category: "Surfaces",
        tags: ["divider", "separator", "line", "hr", "border"],
        props: [
            { name: "variant", type: "'fullWidth' | 'inset' | 'middle'", required: false, description: "The variant of the divider", defaultValue: "'fullWidth'" },
            { name: "orientation", type: "'horizontal' | 'vertical'", required: false, description: "The orientation of the divider", defaultValue: "'horizontal'" },
            { name: "flexItem", type: "boolean", required: false, description: "If true, the divider is a flex item", defaultValue: "false" }
        ],
        examples: [
            { title: "Horizontal Divider", code: "<Divider />" },
            { title: "Inset Divider", code: "<Divider variant=\"inset\" />" }
        ]
    },
    // ACCORDION
    {
        name: "Accordion",
        description: "MUI Accordion component for collapsible panels.",
        category: "Surfaces",
        tags: ["accordion", "collapse", "expandable", "panel", "collapsible"],
        props: [
            { name: "expanded", type: "boolean", required: false, description: "If true, the panel is expanded" },
            { name: "onChange", type: "(event, expanded) => void", required: false, description: "Change event handler" },
            { name: "disabled", type: "boolean", required: false, description: "If true, the panel is disabled", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "AccordionSummary and AccordionDetails" }
        ],
        examples: [
            { title: "Basic Accordion", code: "<Accordion expanded={expanded} onChange={handleChange}><AccordionSummary>Header</AccordionSummary><AccordionDetails>Content</AccordionDetails></Accordion>" }
        ]
    },
    // ACCORDION SUMMARY
    {
        name: "AccordionSummary",
        description: "MUI AccordionSummary component for accordion header.",
        category: "Surfaces",
        tags: ["accordion", "summary", "header", "expand", "collapsible"],
        props: [
            { name: "expandIcon", type: "ReactNode", required: false, description: "Icon to show when expanded" },
            { name: "children", type: "ReactNode", required: true, description: "Header content" }
        ],
        examples: [
            { title: "Accordion Summary", code: "<AccordionSummary expandIcon={<ExpandMoreIcon />}>Click to expand</AccordionSummary>" }
        ]
    },
    // ACCORDION DETAILS
    {
        name: "AccordionDetails",
        description: "MUI AccordionDetails component for accordion content.",
        category: "Surfaces",
        tags: ["accordion", "details", "content", "body", "collapsible"],
        props: [
            { name: "children", type: "ReactNode", required: true, description: "Content" }
        ],
        examples: [
            { title: "Accordion Details", code: "<AccordionDetails>Hidden content here</AccordionDetails>" }
        ]
    },
    // FORM GROUP
    {
        name: "FormGroup",
        description: "MUI FormGroup component for grouping form controls.",
        category: "Inputs",
        tags: ["form", "group", "wrapper", "controls"],
        props: [
            { name: "children", type: "ReactNode", required: true, description: "Form control elements" },
            { name: "sx", type: "object", required: false, description: "Custom styles" }
        ],
        examples: [
            { title: "Form Group", code: "<FormGroup><FormControlLabel control={<Checkbox />} label=\"Option 1\" /><FormControlLabel control={<Checkbox />} label=\"Option 2\" /></FormGroup>" }
        ]
    },
    // RADIO GROUP
    {
        name: "RadioGroup",
        description: "MUI RadioGroup component for grouped radio buttons.",
        category: "Inputs",
        tags: ["radio", "group", "selection", "form"],
        props: [
            { name: "value", type: "string", required: false, description: "Selected value" },
            { name: "onChange", type: "(event) => void", required: false, description: "Change event handler" },
            { name: "row", type: "boolean", required: false, description: "If true, radios are in a row", defaultValue: "false" },
            { name: "children", type: "ReactNode", required: true, description: "Radio buttons" }
        ],
        examples: [
            { title: "Radio Group", code: "<RadioGroup value={value} onChange={(e) => setValue(e.target.value)}><FormControlLabel value=\"A\" control={<Radio />} label=\"Option A\" /><FormControlLabel value=\"B\" control={<Radio />} label=\"Option B\" /></RadioGroup>" }
        ]
    },
    // FAB (Floating Action Button)
    {
        name: "Fab",
        description: "MUI Fab (Floating Action Button) component.",
        category: "Inputs",
        tags: ["fab", "button", "floating", "action", "clickable"],
        props: [
            { name: "variant", type: "'circular' | 'extended'", required: false, description: "The variant of the button", defaultValue: "'circular'" },
            { name: "color", type: "'default' | 'primary' | 'secondary' | 'inherit'", required: false, description: "The color of the component", defaultValue: "'primary'" },
            { name: "size", type: "'small' | 'medium' | 'large'", required: false, description: "The size of the button", defaultValue: "'large'" },
            { name: "onClick", type: "() => void", required: false, description: "Click handler" },
            { name: "children", type: "ReactNode", required: true, description: "Icon or text" }
        ],
        examples: [
            { title: "Circular Fab", code: "<Fab color=\"primary\"><AddIcon /></Fab>" },
            { title: "Extended Fab", code: "<Fab variant=\"extended\"><AddIcon />Add Item</Fab>" }
        ]
    },
    // ICON
    {
        name: "Icon",
        description: "MUI Icon component for displaying icons.",
        category: "Data Display",
        tags: ["icon", "glyph", "symbol", "image"],
        props: [
            { name: "fontSize", type: "'inherit' | 'small' | 'medium' | 'large'", required: false, description: "The size of the icon", defaultValue: "'medium'" },
            { name: "color", type: "'inherit' | 'primary' | 'secondary' | 'action' | 'disabled' | 'error'", required: false, description: "The color of the icon" },
            { name: "children", type: "ReactNode", required: true, description: "Icon content" }
        ],
        examples: [
            { title: "Basic Icon", code: "<Icon fontSize=\"large\">star</Icon>" }
        ]
    },
    // SvgIcon
    {
        name: "SvgIcon",
        description: "MUI SvgIcon component for custom SVG icons.",
        category: "Data Display",
        tags: ["icon", "svg", "custom", "vector"],
        props: [
            { name: "fontSize", type: "'inherit' | 'small' | 'medium' | 'large'", required: false, description: "The size of the icon" },
            { name: "color", type: "string", required: false, description: "The color of the icon" },
            { name: "viewBox", type: "string", required: false, description: "ViewBox for the SVG", defaultValue: "'0 0 24 24'" },
            { name: "children", type: "ReactNode", required: true, description: "SVG path elements" }
        ],
        examples: [
            { title: "SvgIcon", code: "<SvgIcon><path d=\"M12 2L2 22h20L12 2z\" /></SvgIcon>" }
        ]
    }
];
//# sourceMappingURL=mui-components.js.map