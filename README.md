# JSON to Figma Variables Plugin

A Figma plugin that imports JSON data as Figma variables with support for foundation token references and proper type detection.

## Features

- Import JSON data as Figma variables
- **Enhanced Token Support:**
  - Foundation token references: `foundationTokens.unit[8]`, `foundationTokens.colors.red[500]`
  - **Component token references**: `menuTokens.sm.backgroundColor`, `buttonTokens.primary.padding`
  - **Cross-library variable aliases**: Automatically creates variable aliases when referencing existing Foundation or Component Token libraries
- Automatic type detection (FLOAT, COLOR, STRING)
- Proper handling of numeric and color values from token references
- Support for colors, padding, borders, shadows, and more

## Token Library Support

The plugin now supports referencing variables from existing Figma variable collections:

### Foundation Token Support
- `"foundationTokens.unit[8]"` → Creates FLOAT variable with value 8 or aliases to existing Foundation Token
- `"foundationTokens.colors.gray[0]"` → Creates COLOR variable with #FFFFFF or aliases to existing Foundation Token
- `"foundationTokens.shadows.md"` → Creates alias to existing shadow token
- `"foundationTokens.font.weight[500]"` → Creates alias to existing font weight token

### Component Token Support (NEW!)
- `"menuTokens.sm.backgroundColor"` → Creates alias to existing Menu Token variable
- `"buttonTokens.primary.padding"` → Creates alias to existing Button Token variable
- `"componentTokens.card.borderRadius"` → Creates alias to existing Component Token variable

### Automatic Collection Discovery
The plugin automatically discovers and indexes variables from:
- **Foundation Token collections** (collections with "Foundation Tokens" in the name)
- **Component Token collections** (collections with "Component Tokens", "Menu Tokens", "Button Tokens", etc. in the name)

### Variable Alias Creation
When you reference an existing token (e.g., `"foundationTokens.colors.primary[500]"`), the plugin:
1. **First** tries to find and create an alias to the existing variable in your Foundation/Component Token libraries
2. **Fallback** to using the built-in color mapping or direct values if no existing variable is found

This ensures your imported variables maintain proper relationships with your existing design system tokens.

## Development

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run build` to compile TypeScript
4. Import the plugin in Figma using the manifest.json file

## Deployment Options

### Option 1: Publish to Figma Community (Public)

1. **Test thoroughly** in development mode
2. **Add plugin icon** (128x128 PNG) to the project root
3. **Create screenshots** showing the plugin in action
4. **Submit for review**:
   - In Figma, go to Plugins → Development → Your Plugin
   - Click "Publish" button
   - Fill out the publishing form with description, tags, etc.
   - Submit for Figma's review process (takes 1-2 weeks)

### Option 2: Private Distribution

1. **Use the deployment script**:
   ```bash
   ./deploy.sh
   ```

2. **Share with team members**:
   - Send the generated `figma-json-variables-plugin.zip` file to team members
   - They can import it via Plugins → Development → Import plugin from manifest

### Option 3: Organization/Team Distribution

1. **Contact Figma Enterprise** if you have a Figma Organization account
2. **Request private plugin distribution** for your organization
3. **Upload through Figma's enterprise portal**

## Files for Distribution

Essential files needed for the plugin:
- `manifest.json` - Plugin configuration
- `code.js` - Compiled main plugin code
- `ui.html` - Plugin user interface
- Any additional assets (icons, etc.)

## Usage

1. Open the plugin in Figma
2. Paste your JSON data into the input field
3. Select an existing variable collection or create a new one
4. Click "Import Variables"
5. The plugin will create variables with proper types based on your JSON structure

## Example JSON

```json
{
  "colorTokens": {
    "background": "foundationTokens.colors.gray[0]",
    "primaryButton": "foundationTokens.colors.primary[500]",
    "errorText": "foundationTokens.colors.red[600]"
  },
  "spacingTokens": {
    "small": "foundationTokens.unit[8]",
    "medium": "foundationTokens.unit[16]",
    "large": "foundationTokens.unit[24]"
  },
  "regularValues": {
    "directColor": "#FF5733",
    "fontSize": "14px",
    "opacity": 0.75
  }
}
```

## Building

```bash
npm run build
```

## Deployment

```bash
./deploy.sh
```

## Linting

```bash
npm run lint
npm run lint:fix
```

## Color Mapping

The plugin includes a comprehensive color mapping for foundation tokens:

- **Gray**: 0-1000 (from #FFFFFF to #050506)
- **Primary**: 50-950 (blue color palette)
- **Purple**: 50-950 (purple color palette)
- **Orange**: 50-950 (orange color palette)
- **Red**: 50-950 (red color palette)
- **Green**: 50-950 (green color palette)
- **Yellow**: 50-950 (yellow color palette)

All color tokens are automatically resolved to their corresponding hex values and created as COLOR variables in Figma.
