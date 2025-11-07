// This plugin will open a window to prompt the user to enter a number, and
// it will then create that many rectangles on the screen.

// This file holds the main code for plugins. Code in this file has access to
// the *figma document* via the figma global object.
// You can access browser APIs in the <script> tag inside "ui.html" which has a
// full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

// This shows the HTML page in "ui.html".
figma.showUI(__html__, { width: 700, height: 600 });

// Load colors.json data
const colorsData = {
  "colors": {
    "gray": {
      "0": "#FFFFFF",
      "25": "#FCFCFD",
      "50": "#F5F7FA",
      "100": "#F2F4F8",
      "150": "#ECEFF3",
      "200": "#E1E4EA",
      "300": "#CACFD8",
      "400": "#99A0AE",
      "500": "#717784",
      "600": "#525866",
      "700": "#2B303B",
      "800": "#222530",
      "900": "#181B25",
      "950": "#0E121B",
      "1000": "#050506"
    },
    "primary": {
      "0": "#FFFFFF",
      "50": "#EFF6FF",
      "100": "#DBEAFE",
      "200": "#BEDBFF",
      "300": "#8EC5FF",
      "400": "#51A2FF",
      "500": "#2B7FFF",
      "600": "#0561E2",
      "700": "#1447E6",
      "800": "#193CB8",
      "900": "#1C398E",
      "950": "#162456"
    },
    "purple": {
      "50": "#FAF5FF",
      "100": "#F3E8FF",
      "200": "#E9D4FF",
      "300": "#DAB2FF",
      "400": "#C27AFF",
      "500": "#AD46FF",
      "600": "#9810FA",
      "700": "#8200DB",
      "800": "#6E11B0",
      "900": "#59168B",
      "950": "#3C0366"
    },
    "orange": {
      "50": "#FFF7ED",
      "100": "#FFEDD4",
      "200": "#FFD6A8",
      "300": "#FFB86A",
      "400": "#FF8904",
      "500": "#FF6900",
      "600": "#F54A00",
      "700": "#CA3500",
      "800": "#9F2D00",
      "900": "#7E2A0C",
      "950": "#441306"
    },
    "red": {
      "0": "#FFFFFF",
      "50": "#FEF2F2",
      "100": "#FFE2E2",
      "200": "#FFC9C9",
      "300": "#FFA2A2",
      "400": "#FF6467",
      "500": "#FB2C36",
      "600": "#E7000B",
      "700": "#C10007",
      "800": "#9F0712",
      "900": "#82181A",
      "950": "#460809"
    },
    "green": {
      "50": "#F0FDF4",
      "100": "#DCFCE7",
      "200": "#B9F8CF",
      "300": "#7BF1A8",
      "400": "#00D492",
      "500": "#00C951",
      "600": "#00A63E",
      "700": "#008236",
      "800": "#016630",
      "900": "#0D542B",
      "950": "#052E16"
    },
    "yellow": {
      "50": "#FEFCE8",
      "100": "#FEF9C2",
      "200": "#FFF085",
      "300": "#FFDF20",
      "400": "#FCC800",
      "500": "#EFB100",
      "600": "#D08700",
      "700": "#A65F00",
      "800": "#894B00",
      "900": "#733E0A",
      "950": "#432004"
    }
  }
};


// Function to get variables available for assignment (like in Figma's Libraries tab)
async function getAvailableVariablesForAssignment() {
  try {
    // Get all local variable collections
    const localCollections = await figma.variables.getLocalVariableCollectionsAsync();
    const localVars = await figma.variables.getLocalVariablesAsync();
    
    // Note: Library variables from external files are not accessible via plugin API
    // We can only access local variables in the current file
    console.log('Note: Only local variables are accessible via plugin API');
    console.log('Library variables from external files cannot be fetched programmatically');
    
    console.log('=== VARIABLES AVAILABLE FOR ASSIGNMENT ===');
    console.log('(These are the variables you see in Figma\'s "Libraries" tab)');
    
    // Group variables by type and collection
    const colorVars: Variable[] = [];
    const floatVars: Variable[] = [];
    const stringVars: Variable[] = [];
    const booleanVars: Variable[] = [];
    
    const allAvailableVars = [...localVars];
    
    allAvailableVars.forEach(variable => {
      switch (variable.resolvedType) {
        case 'COLOR':
          colorVars.push(variable);
          break;
        case 'FLOAT':
          floatVars.push(variable);
          break;
        case 'STRING':
          stringVars.push(variable);
          break;
        case 'BOOLEAN':
          booleanVars.push(variable);
          break;
      }
    });
    
    console.log('\n🎨 COLOR VARIABLES (for color properties):');
    console.log('=========================================');
    if (colorVars.length > 0) {
      colorVars.forEach((variable, index) => {
        const collection = localCollections.find(c => c.id === variable.variableCollectionId);
        const collectionName = collection?.name || 'Library Collection';
        console.log(`${index + 1}. "${variable.name}" (from "${collectionName}")`);
        
        // Try to get the actual color value
        try {
          const mode = collection?.modes[0];
          if (mode) {
            const value = variable.valuesByMode[mode.modeId];
            if (value && typeof value === 'object' && 'r' in value) {
              // Manual padding function for ES5 compatibility
              const pad = (str: string) => str.length === 1 ? '0' + str : str;
              const hex = `#${pad(Math.round(value.r * 255).toString(16))}${pad(Math.round(value.g * 255).toString(16))}${pad(Math.round(value.b * 255).toString(16))}`;
              console.log(`   Value: ${hex}`);
            }
          }
        } catch (e) {
          // Ignore value extraction errors
        }
      });
    } else {
      console.log('   No color variables found');
    }
    
    console.log('\n📊 FLOAT VARIABLES (for numeric properties):');
    console.log('==========================================');
    if (floatVars.length > 0) {
      floatVars.forEach((variable, index) => {
        const collection = localCollections.find(c => c.id === variable.variableCollectionId);
        const collectionName = collection?.name || 'Library Collection';
        console.log(`${index + 1}. "${variable.name}" (from "${collectionName}")`);
        
        // Try to get the actual numeric value
        try {
          const mode = collection?.modes[0];
          if (mode) {
            const value = variable.valuesByMode[mode.modeId];
            if (typeof value === 'number') {
              console.log(`   Value: ${value}`);
            }
          }
        } catch (e) {
          // Ignore value extraction errors
        }
      });
    } else {
      console.log('   No float variables found');
    }
    
    console.log('\n📝 STRING VARIABLES (for text properties):');
    console.log('=========================================');
    if (stringVars.length > 0) {
      stringVars.forEach((variable, index) => {
        const collection = localCollections.find(c => c.id === variable.variableCollectionId);
        const collectionName = collection?.name || 'Library Collection';
        console.log(`${index + 1}. "${variable.name}" (from "${collectionName}")`);
        
        // Try to get the actual string value
        try {
          const mode = collection?.modes[0];
          if (mode) {
            const value = variable.valuesByMode[mode.modeId];
            if (typeof value === 'string') {
              console.log(`   Value: "${value}"`);
            }
          }
        } catch (e) {
          // Ignore value extraction errors
        }
      });
    } else {
      console.log('   No string variables found');
    }
    
    if (booleanVars.length > 0) {
      console.log('\n✅ BOOLEAN VARIABLES:');
      console.log('====================');
      booleanVars.forEach((variable, index) => {
        const collection = localCollections.find(c => c.id === variable.variableCollectionId);
        const collectionName = collection?.name || 'Library Collection';
        console.log(`${index + 1}. "${variable.name}" (from "${collectionName}")`);
      });
    }
    
    console.log('\n📋 SUMMARY FOR JSON USAGE:');
    console.log('==========================');
    console.log('To reference these variables in your JSON, you would need to:');
    console.log('1. Create variable aliases using figma.variables.createVariableAlias()');
    console.log('2. Use the variable names exactly as shown above');
    console.log('3. Match the variable type (COLOR, FLOAT, STRING) with your property type');
    
    console.log('\n=== END VARIABLE ASSIGNMENT INFO ===\n');
    
    return {
      colorVars,
      floatVars,
      stringVars,
      booleanVars,
      totalCount: allAvailableVars.length
    };
    
  } catch (error) {
    console.error('Error fetching available variables:', error);
    return null;
  }
}

// Send existing variable collections to the UI on load and get assignable variables
(async () => {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  figma.ui.postMessage({ type: 'collections', collections: collections.map(c => ({ id: c.id, name: c.name })) });

  // Get variables available for assignment (like in Libraries tab)
  const assignableVars = await getAvailableVariablesForAssignment();
  
  // Store minimal data for the plugin functionality
  (figma as any)._colorsData = colorsData;
  (figma as any)._assignableVars = assignableVars;
})();

// Calls to "parent.postMessage" from within the HTML page will trigger this
// callback. The callback will be passed the "pluginMessage" property of the
// posted message.
figma.ui.onmessage = async (msg: any) => {
  // Debug: Notify and log the received message
  figma.notify('Received message: ' + JSON.stringify(msg));
  console.log('Received message from UI:', msg);

  if (msg && msg.type === 'import-json-variables') {
    if (!msg.json) {
      figma.notify('No JSON provided in message.');
      figma.closePlugin();
      return;
    }
    try {
      const data = JSON.parse(msg.json);

      // --- Use selected or new collection ---
      let collection: VariableCollection | null = null;
      if (msg.collectionId) {
        collection = await figma.variables.getVariableCollectionByIdAsync(msg.collectionId);
        if (!collection) {
          figma.notify('Selected collection not found.');
          figma.closePlugin();
          return;
        }
      } else if (msg.newCollectionName) {
        collection = figma.variables.createVariableCollection(msg.newCollectionName);
      } else {
        collection = figma.variables.createVariableCollection('Imported Variables');
      }
      if (!collection) {
        figma.notify('No variable collection selected or created.');
        figma.closePlugin();
        return;
      }

      // 2. Helper to detect variable type
      function detectType(value: any): VariableResolvedDataType {
        if (typeof value === 'number') return 'FLOAT';
        if (typeof value === 'string') {
          // Hex color
          if (/^#([A-Fa-f0-9]{3,4}){1,2}$/.test(value)) return 'COLOR';
          // rgb/rgba color
          if (/^rgba?\((\s*\d+\s*,){2,3}\s*\d+\s*\)$/.test(value)) return 'COLOR';
          // 0xAARRGGBB
          if (/^0x[0-9A-Fa-f]{8}$/.test(value)) return 'COLOR';
          // Number as string
          if (!isNaN(Number(value))) return 'FLOAT';
        }
        return 'STRING';
      }

      // Helper function to detect gradient values
      function isGradientValue(value: any): boolean {
        if (typeof value !== 'string') return false;
        
        const lowerValue = value.toLowerCase();
        
        // Check for various gradient patterns
        return (
          lowerValue.includes('gradient') ||
          lowerValue.includes('linear-gradient') ||
          lowerValue.includes('radial-gradient') ||
          lowerValue.includes('conic-gradient') ||
          lowerValue.includes('repeating-linear-gradient') ||
          lowerValue.includes('repeating-radial-gradient') ||
          // CSS gradient functions
          lowerValue.match(/linear-gradient\s*\(/i) !== null ||
          lowerValue.match(/radial-gradient\s*\(/i) !== null ||
          lowerValue.match(/conic-gradient\s*\(/i) !== null ||
          // Common gradient keywords
          lowerValue.includes('to top') ||
          lowerValue.includes('to bottom') ||
          lowerValue.includes('to left') ||
          lowerValue.includes('to right') ||
          lowerValue.includes('deg,') ||
          // Multiple color stops (common in gradients)
          (lowerValue.includes('#') && lowerValue.split('#').length > 2) ||
          (lowerValue.includes('rgb') && lowerValue.split('rgb').length > 2)
        );
      }

      // 3. Recursively create variables for each leaf
      function createVariables(obj: any, path: string[] = [], collection: VariableCollection) {
        // Get Foundation Token variable map and colors data
        const foundationVars: Record<string, Variable> = (figma as any)._foundationVars || {};
        const colorsData: any = (figma as any)._colorsData || {};
        
        if (typeof obj === 'object' && obj !== null && !Array.isArray(obj)) {
          const keys = Object.keys(obj);
          keys.forEach(k => createVariables(obj[k], [...path, k], collection));
        } else {
          const lowerPath = path.map((p: string) => p.toLowerCase());
          if (
            lowerPath.indexOf('zindex') !== -1 ||
            lowerPath.some((p: string) => p.indexOf('transition') !== -1) ||
            lowerPath.some((p: string) => p.indexOf('justifycontent') !== -1)
          ) {
            return;
          }
          const lastKey = lowerPath[lowerPath.length - 1];
          const variableBase = path.map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/');

          // --- Helper to get hex color from token reference ---
          function getHexFromToken(tokenRef: string): string | null {
            // Parse token like "primary-500" to get color and shade
            const parts = tokenRef.split('-');
            if (parts.length >= 2) {
              const colorName = parts[0];
              const shade = parts[1];
              if (colorsData.colors && colorsData.colors[colorName] && colorsData.colors[colorName][shade]) {
                return colorsData.colors[colorName][shade];
              }
            }
            return null;
          }

          // --- Enhanced Token alias mapping helper (searches Foundation + Component tokens) ---
          function findTokenAlias(tokenName: string): Variable | undefined {
            // Get all available token variables (foundation + component)
            const allTokenVars: Record<string, Variable> = (figma as any)._allTokenVars || {};
            const componentVars: Record<string, Variable> = (figma as any)._componentVars || {};
            
            // Try to find a variable in any token collection by token name
            const allKeys = Object.keys(allTokenVars);
            
            // Try different variations of the token name
            const variations = [
              tokenName,
              tokenName.toLowerCase(),
              tokenName.replace('-', '/'),
              tokenName.replace('-', ' '),
              `color/${tokenName}`,
              `color/${tokenName.replace('-', '/')}`,
              `colors/${tokenName}`,
              `colors/${tokenName.replace('-', '/')}`,
              `component/${tokenName}`,
              `component/${tokenName.replace('-', '/')}`,
              `foundation/${tokenName}`,
              `foundation/${tokenName.replace('-', '/')}`,
              tokenName.replace(/(\w+)-(\d+)/, '$1 $2'),
              tokenName.replace(/(\w+)-(\d+)/, '$1/$2')
            ];
            
            // First try exact matches in all token collections
            for (const variation of variations) {
              if (allTokenVars[variation]) {
                return allTokenVars[variation];
              }
              if (allTokenVars[variation.toLowerCase()]) {
                return allTokenVars[variation.toLowerCase()];
              }
            }
            
            // Try partial matching across all collections
            for (const key of allKeys) {
              const variable = allTokenVars[key];
              if (variable && typeof variable === 'object' && 'name' in variable) {
                const varName = variable.name.toLowerCase();
                const searchToken = tokenName.toLowerCase();
                
                // Check if variable name contains the token parts
                if (varName.includes(searchToken) || 
                    varName.includes(searchToken.replace('-', '/')) ||
                    varName.includes(searchToken.replace('-', ' '))) {
                  return variable;
                }
              }
            }
            
            return undefined;
          }

          // --- Legacy Foundation Token alias mapping helper (for backward compatibility) ---
          function findFoundationAlias(tokenName: string): Variable | undefined {
            return findTokenAlias(tokenName);
          }

          // --- Helper to parse foundation token references ---
          function parseFoundationTokenReference(value: string): { variable: Variable | null, isNumeric: boolean, isColor: boolean, hexValue?: string } {
            console.log(`🔍 Parsing foundation token: "${value}"`);
            
            // Check for foundationToken.unit[number] pattern (note: singular "foundationToken")
            const unitMatch = value.match(/foundationToken\.unit\[(\d+)\]/);
            if (unitMatch) {
              const unitNumber = parseInt(unitMatch[1], 10);
              console.log(`  📏 Unit token found: ${unitNumber}`);
              
              // Look for a foundation variable that represents this unit value
              const searchTerms = [
                `unit-${unitNumber}`, `unit/${unitNumber}`, `unit ${unitNumber}`, `${unitNumber}`,
                `unit-${unitNumber}px`, `unit/${unitNumber}px`, `spacing-${unitNumber}`, `spacing/${unitNumber}`
              ];
              
              let unitVar = null;
              for (const term of searchTerms) {
                unitVar = findTokenAlias(term);
                if (unitVar) {
                  console.log(`  ✅ Found unit variable: "${unitVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!unitVar) {
                console.log(`  ❌ No unit variable found for: ${unitNumber}`);
              }
              
              return { variable: unitVar || null, isNumeric: true, isColor: false };
            }

            // Also check for foundationTokens.unit[number] pattern (plural for backward compatibility)
            const unitMatchPlural = value.match(/foundationTokens\.unit\[(\d+)\]/);
            if (unitMatchPlural) {
              const unitNumber = parseInt(unitMatchPlural[1], 10);
              console.log(`  📏 Unit token found (plural): ${unitNumber}`);
              
              // Look for a foundation variable that represents this unit value
              const searchTerms = [
                `unit-${unitNumber}`, `unit/${unitNumber}`, `unit ${unitNumber}`, `${unitNumber}`,
                `unit-${unitNumber}px`, `unit/${unitNumber}px`, `spacing-${unitNumber}`, `spacing/${unitNumber}`
              ];
              
              let unitVar = null;
              for (const term of searchTerms) {
                unitVar = findTokenAlias(term);
                if (unitVar) {
                  console.log(`  ✅ Found unit variable: "${unitVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!unitVar) {
                console.log(`  ❌ No unit variable found for: ${unitNumber}`);
              }
              
              return { variable: unitVar || null, isNumeric: true, isColor: false };
            }

            // Check for foundationToken.colors.colorName[shade] pattern (singular)
            const colorMatch = value.match(/foundationToken\.colors\.([a-zA-Z]+)\[(\d+)\]/);
            if (colorMatch) {
              const colorName = colorMatch[1];
              const shade = colorMatch[2];
              console.log(`  🎨 Color token found: ${colorName}[${shade}]`);
              
              // Try to find foundation variable first
              const searchTerms = [
                `colors-${colorName}-${shade}`, `colors/${colorName}/${shade}`, 
                `${colorName}-${shade}`, `${colorName}/${shade}`,
                `color-${colorName}-${shade}`, `color/${colorName}/${shade}`,
                `colors-${colorName}${shade}`, `color-${colorName}${shade}`
              ];
              
              let colorVar = null;
              for (const term of searchTerms) {
                colorVar = findTokenAlias(term);
                if (colorVar) {
                  console.log(`  ✅ Found color variable: "${colorVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              // Look up hex value from colorsData
              let hexValue: string | undefined;
              if (colorsData.colors && colorsData.colors[colorName] && colorsData.colors[colorName][shade]) {
                hexValue = colorsData.colors[colorName][shade];
                console.log(`  🎨 Found hex value: ${hexValue}`);
              }
              
              if (!colorVar && !hexValue) {
                console.log(`  ❌ No color variable or hex value found for: ${colorName}[${shade}]`);
              }
              
              return { variable: colorVar || null, isNumeric: false, isColor: true, hexValue };
            }

            // Also check for foundationTokens.colors.colorName[shade] pattern (plural for backward compatibility)
            const colorMatchPlural = value.match(/foundationTokens\.colors\.([a-zA-Z]+)\[(\d+)\]/);
            if (colorMatchPlural) {
              const colorName = colorMatchPlural[1];
              const shade = colorMatchPlural[2];
              console.log(`  🎨 Color token found (plural): ${colorName}[${shade}]`);
              
              // Try to find foundation variable first
              const searchTerms = [
                `colors-${colorName}-${shade}`, `colors/${colorName}/${shade}`, 
                `${colorName}-${shade}`, `${colorName}/${shade}`,
                `color-${colorName}-${shade}`, `color/${colorName}/${shade}`,
                `colors-${colorName}${shade}`, `color-${colorName}${shade}`
              ];
              
              let colorVar = null;
              for (const term of searchTerms) {
                colorVar = findTokenAlias(term);
                if (colorVar) {
                  console.log(`  ✅ Found color variable: "${colorVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              // Look up hex value from colorsData
              let hexValue: string | undefined;
              if (colorsData.colors && colorsData.colors[colorName] && colorsData.colors[colorName][shade]) {
                hexValue = colorsData.colors[colorName][shade];
                console.log(`  🎨 Found hex value: ${hexValue}`);
              }
              
              if (!colorVar && !hexValue) {
                console.log(`  ❌ No color variable or hex value found for: ${colorName}[${shade}]`);
              }
              
              return { variable: colorVar || null, isNumeric: false, isColor: true, hexValue };
            }

            // Check for foundationToken.border.radius[number] pattern (singular)
            const borderRadiusMatch = value.match(/foundationToken\.border\.radius\[(\d+)\]/);
            if (borderRadiusMatch) {
              const radius = borderRadiusMatch[1];
              console.log(`  📐 Border radius token found: ${radius}`);
              
              const searchTerms = [
                `border-radius-${radius}`, `border/radius/${radius}`, `borderradius-${radius}`,
                `radius-${radius}`, `radius/${radius}`, `border-radius${radius}`,
                `borderRadius-${radius}`, `borderRadius/${radius}`
              ];
              
              let radiusVar = null;
              for (const term of searchTerms) {
                radiusVar = findTokenAlias(term);
                if (radiusVar) {
                  console.log(`  ✅ Found border radius variable: "${radiusVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!radiusVar) {
                console.log(`  ❌ No border radius variable found for: ${radius}`);
              }
              
              return { variable: radiusVar || null, isNumeric: true, isColor: false };
            }

            // Check for foundationToken.border.width[number] pattern (singular)
            const borderWidthMatch = value.match(/foundationToken\.border\.width\[(\d+)\]/);
            if (borderWidthMatch) {
              const width = borderWidthMatch[1];
              console.log(`  📏 Border width token found: ${width}`);
              
              const searchTerms = [
                `border-width-${width}`, `border/width/${width}`, `borderwidth-${width}`,
                `width-${width}`, `border-${width}`, `borderWidth-${width}`
              ];
              
              let widthVar = null;
              for (const term of searchTerms) {
                widthVar = findTokenAlias(term);
                if (widthVar) {
                  console.log(`  ✅ Found border width variable: "${widthVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!widthVar) {
                console.log(`  ❌ No border width variable found for: ${width}`);
              }
              
              return { variable: widthVar || null, isNumeric: true, isColor: false };
            }

            // Also check for foundationTokens.border.radius[number] pattern (plural for backward compatibility)
            const borderRadiusMatchPlural = value.match(/foundationTokens\.border\.radius\[(\d+)\]/);
            if (borderRadiusMatchPlural) {
              const radius = borderRadiusMatchPlural[1];
              console.log(`  📐 Border radius token found (plural): ${radius}`);
              
              const searchTerms = [
                `border-radius-${radius}`, `border/radius/${radius}`, `borderradius-${radius}`,
                `radius-${radius}`, `radius/${radius}`, `border-radius${radius}`,
                `borderRadius-${radius}`, `borderRadius/${radius}`
              ];
              
              let radiusVar = null;
              for (const term of searchTerms) {
                radiusVar = findTokenAlias(term);
                if (radiusVar) {
                  console.log(`  ✅ Found border radius variable: "${radiusVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!radiusVar) {
                console.log(`  ❌ No border radius variable found for: ${radius}`);
              }
              
              return { variable: radiusVar || null, isNumeric: true, isColor: false };
            }

            // Also check for foundationTokens.border.width[number] pattern (plural for backward compatibility)
            const borderWidthMatchPlural = value.match(/foundationTokens\.border\.width\[(\d+)\]/);
            if (borderWidthMatchPlural) {
              const width = borderWidthMatchPlural[1];
              console.log(`  📏 Border width token found (plural): ${width}`);
              
              const searchTerms = [
                `border-width-${width}`, `border/width/${width}`, `borderwidth-${width}`,
                `width-${width}`, `border-${width}`, `borderWidth-${width}`
              ];
              
              let widthVar = null;
              for (const term of searchTerms) {
                widthVar = findTokenAlias(term);
                if (widthVar) {
                  console.log(`  ✅ Found border width variable: "${widthVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!widthVar) {
                console.log(`  ❌ No border width variable found for: ${width}`);
              }
              
              return { variable: widthVar || null, isNumeric: true, isColor: false };
            }

            // Check for foundationToken.font.size.body.md.fontSize pattern (singular)
            const fontSizeMatch = value.match(/foundationToken\.font\.size\.([a-zA-Z]+)\.([a-zA-Z]+)\.fontSize/);
            if (fontSizeMatch) {
              const category = fontSizeMatch[1]; // e.g., "body"
              const size = fontSizeMatch[2]; // e.g., "md"
              console.log(`  📝 Font size token found: ${category}.${size}.fontSize`);
              
              const searchTerms = [
                `font-size-${category}-${size}-fontsize`, `font/size/${category}/${size}/fontsize`,
                `fontsize-${category}-${size}`, `fontSize-${category}-${size}`,
                `font-size-${category}-${size}`, `font/size/${category}/${size}`,
                `text-${category}-${size}`, `typography-${category}-${size}`
              ];
              
              let fontVar = null;
              for (const term of searchTerms) {
                fontVar = findTokenAlias(term);
                if (fontVar) {
                  console.log(`  ✅ Found font size variable: "${fontVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!fontVar) {
                console.log(`  ❌ No font size variable found for: ${category}.${size}.fontSize`);
              }
              
              return { variable: fontVar || null, isNumeric: true, isColor: false };
            }

            // Check for foundationToken.font.weight[number] pattern (singular)
            const fontWeightMatch = value.match(/foundationToken\.font\.weight\[(\d+)\]/);
            if (fontWeightMatch) {
              const weight = fontWeightMatch[1];
              console.log(`  📝 Font weight token found: ${weight}`);
              
              const searchTerms = [
                `font-weight-${weight}`, `font/weight/${weight}`, `fontweight-${weight}`,
                `weight-${weight}`, `fontWeight-${weight}`, `typography-weight-${weight}`
              ];
              
              let fontVar = null;
              for (const term of searchTerms) {
                fontVar = findTokenAlias(term);
                if (fontVar) {
                  console.log(`  ✅ Found font weight variable: "${fontVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!fontVar) {
                console.log(`  ❌ No font weight variable found for: ${weight}`);
              }
              
              return { variable: fontVar || null, isNumeric: true, isColor: false };
            }

            // Check for foundationToken.shadows pattern (singular)
            const shadowMatch = value.match(/foundationToken\.shadows\.([a-zA-Z]+)/);
            if (shadowMatch) {
              const shadowName = shadowMatch[1];
              console.log(`  🌫️ Shadow token found: ${shadowName}`);
              
              const searchTerms = [
                `shadows-${shadowName}`, `shadows/${shadowName}`, `shadow-${shadowName}`, 
                `shadow/${shadowName}`, `boxShadow-${shadowName}`, `elevation-${shadowName}`
              ];
              
              let shadowVar = null;
              for (const term of searchTerms) {
                shadowVar = findTokenAlias(term);
                if (shadowVar) {
                  console.log(`  ✅ Found shadow variable: "${shadowVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!shadowVar) {
                console.log(`  ❌ No shadow variable found for: ${shadowName}`);
              }
              
              return { variable: shadowVar || null, isNumeric: false, isColor: false };
            }

            // Also check for foundationTokens.font.size.body.md.fontSize pattern (plural for backward compatibility)
            const fontSizeMatchPlural = value.match(/foundationTokens\.font\.size\.([a-zA-Z]+)\.([a-zA-Z]+)\.fontSize/);
            if (fontSizeMatchPlural) {
              const category = fontSizeMatchPlural[1]; // e.g., "body"
              const size = fontSizeMatchPlural[2]; // e.g., "md"
              console.log(`  📝 Font size token found (plural): ${category}.${size}.fontSize`);
              
              const searchTerms = [
                `font-size-${category}-${size}-fontsize`, `font/size/${category}/${size}/fontsize`,
                `fontsize-${category}-${size}`, `fontSize-${category}-${size}`,
                `font-size-${category}-${size}`, `font/size/${category}/${size}`,
                `text-${category}-${size}`, `typography-${category}-${size}`
              ];
              
              let fontVar = null;
              for (const term of searchTerms) {
                fontVar = findTokenAlias(term);
                if (fontVar) {
                  console.log(`  ✅ Found font size variable: "${fontVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!fontVar) {
                console.log(`  ❌ No font size variable found for: ${category}.${size}.fontSize`);
              }
              
              return { variable: fontVar || null, isNumeric: true, isColor: false };
            }

            // Also check for foundationTokens.font.weight[number] pattern (plural for backward compatibility)
            const fontWeightMatchPlural = value.match(/foundationTokens\.font\.weight\[(\d+)\]/);
            if (fontWeightMatchPlural) {
              const weight = fontWeightMatchPlural[1];
              console.log(`  📝 Font weight token found (plural): ${weight}`);
              
              const searchTerms = [
                `font-weight-${weight}`, `font/weight/${weight}`, `fontweight-${weight}`,
                `weight-${weight}`, `fontWeight-${weight}`, `typography-weight-${weight}`
              ];
              
              let fontVar = null;
              for (const term of searchTerms) {
                fontVar = findTokenAlias(term);
                if (fontVar) {
                  console.log(`  ✅ Found font weight variable: "${fontVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!fontVar) {
                console.log(`  ❌ No font weight variable found for: ${weight}`);
              }
              
              return { variable: fontVar || null, isNumeric: true, isColor: false };
            }

            // Also check for foundationTokens.shadows pattern (plural for backward compatibility)
            const shadowMatchPlural = value.match(/foundationTokens\.shadows\.([a-zA-Z]+)/);
            if (shadowMatchPlural) {
              const shadowName = shadowMatchPlural[1];
              console.log(`  🌫️ Shadow token found (plural): ${shadowName}`);
              
              const searchTerms = [
                `shadows-${shadowName}`, `shadows/${shadowName}`, `shadow-${shadowName}`, 
                `shadow/${shadowName}`, `boxShadow-${shadowName}`, `elevation-${shadowName}`
              ];
              
              let shadowVar = null;
              for (const term of searchTerms) {
                shadowVar = findTokenAlias(term);
                if (shadowVar) {
                  console.log(`  ✅ Found shadow variable: "${shadowVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!shadowVar) {
                console.log(`  ❌ No shadow variable found for: ${shadowName}`);
              }
              
              return { variable: shadowVar || null, isNumeric: false, isColor: false };
            }

            // Check for other foundationToken patterns (generic fallback - singular)
            const tokenMatch = value.match(/foundationToken\.([a-zA-Z][a-zA-Z0-9._\[\]]+)/);
            if (tokenMatch) {
              const tokenPath = tokenMatch[1];
              console.log(`  🔧 Generic token found: ${tokenPath}`);
              
              // Convert array notation to dash notation (e.g., "colors.primary[500]" -> "colors-primary-500")
              const normalizedPath = tokenPath.replace(/\[(\d+)\]/g, '-$1').replace(/\./g, '-');
              const slashPath = tokenPath.replace(/\[(\d+)\]/g, '/$1').replace(/\./g, '/');
              
              const searchTerms = [
                normalizedPath, slashPath, tokenPath,
                normalizedPath.toLowerCase(), slashPath.toLowerCase()
              ];
              
              let foundVar = null;
              for (const term of searchTerms) {
                foundVar = findTokenAlias(term);
                if (foundVar) {
                  console.log(`  ✅ Found generic variable: "${foundVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!foundVar) {
                console.log(`  ❌ No generic variable found for: ${tokenPath}`);
              }
              
              // Determine if it's numeric or color based on the path
              const isNumeric = /\d+/.test(tokenPath) || tokenPath.includes('unit') || tokenPath.includes('size') || tokenPath.includes('weight') || tokenPath.includes('radius') || tokenPath.includes('width');
              const isColor = tokenPath.includes('color') || tokenPath.includes('background');
              
              return { variable: foundVar || null, isNumeric, isColor };
            }

            // Check for other foundationTokens patterns (generic fallback - plural for backward compatibility)
            const tokenMatchPlural = value.match(/foundationTokens\.([a-zA-Z][a-zA-Z0-9._\[\]]+)/);
            if (tokenMatchPlural) {
              const tokenPath = tokenMatchPlural[1];
              console.log(`  🔧 Generic token found (plural): ${tokenPath}`);
              
              // Convert array notation to dash notation (e.g., "colors.primary[500]" -> "colors-primary-500")
              const normalizedPath = tokenPath.replace(/\[(\d+)\]/g, '-$1').replace(/\./g, '-');
              const slashPath = tokenPath.replace(/\[(\d+)\]/g, '/$1').replace(/\./g, '/');
              
              const searchTerms = [
                normalizedPath, slashPath, tokenPath,
                normalizedPath.toLowerCase(), slashPath.toLowerCase()
              ];
              
              let foundVar = null;
              for (const term of searchTerms) {
                foundVar = findTokenAlias(term);
                if (foundVar) {
                  console.log(`  ✅ Found generic variable: "${foundVar.name}" via search term: "${term}"`);
                  break;
                }
              }
              
              if (!foundVar) {
                console.log(`  ❌ No generic variable found for: ${tokenPath}`);
              }
              
              // Determine if it's numeric or color based on the path
              const isNumeric = /\d+/.test(tokenPath) || tokenPath.includes('unit') || tokenPath.includes('size') || tokenPath.includes('weight') || tokenPath.includes('radius') || tokenPath.includes('width');
              const isColor = tokenPath.includes('color') || tokenPath.includes('background');
              
              return { variable: foundVar || null, isNumeric, isColor };
            }

            console.log(`  ❌ No pattern matched for: ${value}`);
            return { variable: null, isNumeric: false, isColor: false };
          }

          // --- Helper to parse component token references ---
          function parseComponentTokenReference(value: string): { variable: Variable | null, isNumeric: boolean, isColor: boolean } {
            // Check for componentTokens.tokenName pattern
            const componentMatch = value.match(/componentTokens\.([a-zA-Z][a-zA-Z0-9._\[\]]+)/);
            if (componentMatch) {
              const tokenPath = componentMatch[1];
              // Convert array notation to dash notation and dots to dashes
              const normalizedPath = tokenPath.replace(/\[(\d+)\]/g, '-$1').replace(/\./g, '-');
              const foundVar = findTokenAlias(normalizedPath) ||
                             findTokenAlias(`component-${normalizedPath}`) ||
                             findTokenAlias(`component/${normalizedPath.replace(/-/g, '/')}`);
              
              // Determine if it's numeric or color based on the token name
              const isNumeric = /\d+$/.test(normalizedPath) || normalizedPath.includes('unit') || normalizedPath.includes('size') || normalizedPath.includes('weight');
              const isColor = normalizedPath.includes('color') || normalizedPath.includes('background');
              
              return { variable: foundVar || null, isNumeric, isColor };
            }

            // Check for menuTokens, buttonTokens, etc. patterns
            const specificTokenMatch = value.match(/([a-zA-Z]+)Tokens\.([a-zA-Z][a-zA-Z0-9._\[\]]+)/);
            if (specificTokenMatch) {
              const tokenType = specificTokenMatch[1]; // e.g., "menu", "button"
              const tokenPath = specificTokenMatch[2];
              const normalizedPath = tokenPath.replace(/\[(\d+)\]/g, '-$1').replace(/\./g, '-');
              
              const foundVar = findTokenAlias(`${tokenType}-${normalizedPath}`) ||
                             findTokenAlias(`${tokenType}/${normalizedPath.replace(/-/g, '/')}`) ||
                             findTokenAlias(normalizedPath) ||
                             findTokenAlias(`component-${tokenType}-${normalizedPath}`);
              
              const isNumeric = /\d+$/.test(normalizedPath) || normalizedPath.includes('unit') || normalizedPath.includes('size') || normalizedPath.includes('weight');
              const isColor = normalizedPath.includes('color') || normalizedPath.includes('background');
              
              return { variable: foundVar || null, isNumeric, isColor };
            }

            return { variable: null, isNumeric: false, isColor: false };
          }

          // --- Check for foundation token references first ---
          if (typeof obj === 'string' && (obj.includes('foundationToken.') || obj.includes('foundationTokens.'))) {
            const tokenResult = parseFoundationTokenReference(obj);
            
            // Handle numeric tokens (like foundationToken.unit[8] or foundationTokens.unit[8])
            if (tokenResult.isNumeric) {
              const unitMatch = obj.match(/foundationTokens?\.unit\[(\d+)\]/);
              if (unitMatch) {
                const unitNumber = parseInt(unitMatch[1], 10);
                const variable = figma.variables.createVariable(variableBase, collection, 'FLOAT');
                if (tokenResult.variable) {
                  // If foundation variable exists, create alias
                  variable.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(tokenResult.variable));
                } else {
                  // If no foundation variable, use the numeric value directly
                  variable.setValueForMode(collection.modes[0].modeId, unitNumber);
                }
                return;
              }
            }
            
            // Handle color tokens (like foundationToken.colors.gray[0] or foundationTokens.colors.gray[0])
            else if (tokenResult.isColor) {
              const variable = figma.variables.createVariable(variableBase, collection, 'COLOR');
              if (tokenResult.variable) {
                // If foundation variable exists, create alias
                variable.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(tokenResult.variable));
              } else if (tokenResult.hexValue) {
                // If no foundation variable but we have hex value, use it
                let hex = tokenResult.hexValue.replace('#', '');
                if (hex.length === 3) hex = hex.split('').map(x => x + x).join('');
                if (hex.length === 6) {
                  const color = {
                    r: parseInt(hex.substring(0, 2), 16) / 255,
                    g: parseInt(hex.substring(2, 4), 16) / 255,
                    b: parseInt(hex.substring(4, 6), 16) / 255,
                  };
                  variable.setValueForMode(collection.modes[0].modeId, color);
                }
              }
              return;
            }
            
            // Handle other foundation tokens
            else if (tokenResult.variable) {
              const variable = figma.variables.createVariable(variableBase, collection, 'STRING');
              variable.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(tokenResult.variable));
              return;
            }
            
            // If we can't resolve the token, fall through to string handling
          }

          // --- Check for component token references ---
          if (typeof obj === 'string' && (obj.includes('Tokens.') || obj.includes('componentTokens.'))) {
            const componentResult = parseComponentTokenReference(obj);
            
            if (componentResult.variable) {
              // Determine variable type based on the token characteristics
              let variableType: VariableResolvedDataType = 'STRING';
              if (componentResult.isNumeric) {
                variableType = 'FLOAT';
              } else if (componentResult.isColor) {
                variableType = 'COLOR';
              }
              
              const variable = figma.variables.createVariable(variableBase, collection, variableType);
              variable.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(componentResult.variable));
              return;
            }
            
            // If we can't resolve the component token, fall through to string handling
          }

          // --- Special handling for direct color values and non-foundation token color references ---
          if (typeof obj === 'string' && (
            obj.startsWith('#') ||
            obj.startsWith('rgb') ||
            /^0x[0-9A-Fa-f]{8}$/.test(obj) ||
            /#[a-zA-Z]/.test(obj) // Handles cases like #primary-500
          )) {
            // Enhanced gradient detection - convert any gradient to white color
            if (isGradientValue(obj)) {
              const variable = figma.variables.createVariable([...path, 'color'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'COLOR');
              variable.setValueForMode(collection.modes[0].modeId, { r: 1, g: 1, b: 1 });
              return;
            }

            // Check for token reference first
            const tokenMatch = obj.match(/#([a-zA-Z][a-zA-Z0-9-]+)/);
            if (tokenMatch) {
              const tokenName = tokenMatch[1];
              // Find corresponding variable in Foundation Token collection by token name
              const aliasVar = findFoundationAlias(tokenName);
              if (aliasVar) {
                const variable = figma.variables.createVariable([...path, 'color'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'COLOR');
                variable.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(aliasVar));
                return;
              }
            }

            // Try to find foundation token by direct lookup
            const tokenName = obj.replace('#', '');
            const aliasVar = findFoundationAlias(tokenName);
            if (aliasVar) {
              const variable = figma.variables.createVariable([...path, 'color'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'COLOR');
              variable.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(aliasVar));
              return;
            }
            
            // Fallback to parsing as a direct color value
            let variableType: VariableResolvedDataType = 'COLOR';
            const variable = figma.variables.createVariable([...path, 'color'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, variableType);
            
            // Parse as color (hex, rgb, or fallback to white)
            let color = { r: 1, g: 1, b: 1 };
            let validColor = true;
            if (obj.startsWith('#')) {
              let hex = obj.replace('#', '');
              if (hex.length === 3) hex = hex.split('').map(x => x + x).join('');
              if (hex.length === 6) {
                const r = parseInt(hex.substring(0, 2), 16) / 255;
                const g = parseInt(hex.substring(2, 4), 16) / 255;
                const b = parseInt(hex.substring(4, 6), 16) / 255;
                if (isNaN(r) || isNaN(g) || isNaN(b)) validColor = false;
                else color = { r, g, b };
              } else {
                validColor = false;
              }
            } else if (/^[A-Fa-f0-9]{6}$/.test(obj)) {
              // Direct hex color (e.g., FFFFFF)
              const r = parseInt(obj.substring(0, 2), 16) / 255;
              const g = parseInt(obj.substring(2, 4), 16) / 255;
              const b = parseInt(obj.substring(4, 6), 16) / 255;
              if (isNaN(r) || isNaN(g) || isNaN(b)) validColor = false;
              else color = { r, g, b };
            } else if (obj.startsWith('rgb')) {
              const nums = obj.match(/\d+/g)?.map(Number) || [];
              if (nums.length >= 3 && !nums.some(isNaN)) {
                color = {
                  r: nums[0] / 255,
                  g: nums[1] / 255,
                  b: nums[2] / 255,
                };
              } else {
                validColor = false;
              }
            } else {
              validColor = false;
            }
            if (validColor) {
              variable.setValueForMode(collection.modes[0].modeId, color);
            } else {
              variable.setValueForMode(collection.modes[0].modeId, { r: 1, g: 1, b: 1 });
            }
            return;
          }

          // --- Special handling for padding anywhere in the path ---
          if (lowerPath.indexOf('padding') !== -1 && typeof obj === 'string' && obj.split(' ').length === 2) {
            const [yVal, xVal] = obj.split(' ');
            // y
            if (/px$/i.test(yVal)) {
              const num = parseFloat(yVal);
              if (!isNaN(num)) {
                const variable = figma.variables.createVariable([...path, 'y'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                variable.setValueForMode(collection.modes[0].modeId, num);
              }
            }
            // x
            if (/px$/i.test(xVal)) {
              const num = parseFloat(xVal);
              if (!isNaN(num)) {
                const variable = figma.variables.createVariable([...path, 'x'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                variable.setValueForMode(collection.modes[0].modeId, num);
              }
            }
            return;
          }

          // --- Special handling for border and outline anywhere in the path ---
          if (lowerPath.indexOf('border') !== -1 || lowerPath.indexOf('outline') !== -1) {
            // Handle '{width}px solid {color}'
            if (typeof obj === 'string') {
              const borderMatch = obj.match(/^(\d+(?:\.\d+)?)px solid (.+)$/i);
              if (borderMatch) {
                const width = parseFloat(borderMatch[1]);
                const colorStr = borderMatch[2].trim();
                if (!isNaN(width)) {
                  const widthVar = figma.variables.createVariable([...path, 'width'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                  widthVar.setValueForMode(collection.modes[0].modeId, width);
                }
                if (colorStr && colorStr.toLowerCase() !== 'none' && colorStr.toLowerCase() !== 'solid') {
                  const colorVar = figma.variables.createVariable([...path, 'color'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'COLOR');
                  
                  const tokenMatch = colorStr.match(/#([a-zA-Z][a-zA-Z0-9-]+)/);
                  if (tokenMatch) {
                      const tokenName = tokenMatch[1];
                      const aliasVar = findFoundationAlias(tokenName);
                      if (aliasVar) {
                        colorVar.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(aliasVar));
                        return;
                      }
                  }

                  let color = { r: 0, g: 0, b: 0 };
                  if (colorStr.startsWith('#')) {
                    let hex = colorStr.replace('#', '');
                    if (hex.length === 3) hex = hex.split('').map(x => x + x).join('');
                    if (hex.length === 6) {
                      color = {
                        r: parseInt(hex.substring(0, 2), 16) / 255,
                        g: parseInt(hex.substring(2, 4), 16) / 255,
                        b: parseInt(hex.substring(4, 6), 16) / 255,
                      };
                    }
                  } else if (colorStr.startsWith('rgb')) {
                    const nums = colorStr.match(/\d+/g)?.map(Number) || [0, 0, 0];
                    color = {
                      r: nums[0] / 255,
                      g: nums[1] / 255,
                      b: nums[2] / 255,
                    };
                  }
                  colorVar.setValueForMode(collection.modes[0].modeId, color);
                }
                return;
              }
              // Ignore 'none' and 'solid'
              if (obj.toLowerCase() === 'none' || obj.toLowerCase() === 'solid') {
                return;
              }
            }
            if (typeof obj === 'string' && /px$/i.test(obj)) {
              const num = parseFloat(obj);
              if (!isNaN(num)) {
                const variable = figma.variables.createVariable([...path, 'width'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                variable.setValueForMode(collection.modes[0].modeId, num);
              }
              return;
            }
            if (typeof obj === 'number') {
              const variable = figma.variables.createVariable([...path, 'width'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
              variable.setValueForMode(collection.modes[0].modeId, obj);
              return;
            }
            if (typeof obj === 'string' && (obj.startsWith('#') || obj.startsWith('rgb') || /^0x[0-9A-Fa-f]{8}$/.test(obj) || obj.indexOf('primary') !== -1)) {
              const variable = figma.variables.createVariable([...path, 'color'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'COLOR');
              
              // Try to find foundation token by token reference
              const tokenName = obj.replace(/^#/, '');
              const aliasVar = findFoundationAlias(tokenName);
              if (aliasVar) {
                variable.setValueForMode(collection.modes[0].modeId, figma.variables.createVariableAlias(aliasVar));
                return;
              }
              
              // Fallback: Use color parsing from previous logic
              let color = { r: 0, g: 0, b: 0 };
              if (obj.startsWith('#')) {
                let hex = obj.replace('#', '');
                if (hex.length === 3) hex = hex.split('').map(x => x + x).join('');
                if (hex.length === 6) {
                  color = {
                    r: parseInt(hex.substring(0, 2), 16) / 255,
                    g: parseInt(hex.substring(2, 4), 16) / 255,
                    b: parseInt(hex.substring(4, 6), 16) / 255,
                  };
                }
              } else if (obj.startsWith('rgb')) {
                const nums = obj.match(/\d+/g)?.map(Number) || [0, 0, 0];
                color = {
                  r: nums[0] / 255,
                  g: nums[1] / 255,
                  b: nums[2] / 255,
                };
              }
              variable.setValueForMode(collection.modes[0].modeId, color);
              return;
            }
          }

          // --- Special handling for shadow anywhere in the path ---
          if (lowerPath.indexOf('shadow') !== -1 && typeof obj === 'string') {
            // Expecting: x y blur spread color (e.g., '0px 1px 2px 3px #000000')
            const parts = obj.split(' ');
            if (parts.length >= 5) {
              const [xVal, yVal, blurVal, spreadVal, ...colorParts] = parts;
              // x
              if (/px$/i.test(xVal)) {
                const num = parseFloat(xVal);
                if (!isNaN(num)) {
                  const variable = figma.variables.createVariable([...path, 'x'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                  variable.setValueForMode(collection.modes[0].modeId, num);
                }
              }
              // y
              if (/px$/i.test(yVal)) {
                const num = parseFloat(yVal);
                if (!isNaN(num)) {
                  const variable = figma.variables.createVariable([...path, 'y'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                  variable.setValueForMode(collection.modes[0].modeId, num);
                }
              }
              // blur
              if (/px$/i.test(blurVal)) {
                const num = parseFloat(blurVal);
                if (!isNaN(num)) {
                  const variable = figma.variables.createVariable([...path, 'blur'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                  variable.setValueForMode(collection.modes[0].modeId, num);
                }
              }
              // spread
              if (/px$/i.test(spreadVal)) {
                const num = parseFloat(spreadVal);
                if (!isNaN(num)) {
                  const variable = figma.variables.createVariable([...path, 'spread'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'FLOAT');
                  variable.setValueForMode(collection.modes[0].modeId, num);
                }
              }
              // color
              const colorStr = colorParts.join(' ');
              if (colorStr.startsWith('#') || colorStr.startsWith('rgb') || /^0x[0-9A-Fa-f]{8}$/.test(colorStr) || colorStr.indexOf('primary') !== -1) {
                const variable = figma.variables.createVariable([...path, 'color'].map(p => p.replace(/[^a-zA-Z0-9 _/-]/g, '')).join('/'), collection, 'COLOR');
                let color = { r: 0, g: 0, b: 0 };
                if (colorStr.startsWith('#')) {
                  let hex = colorStr.replace('#', '');
                  if (hex.length === 3) hex = hex.split('').map(x => x + x).join('');
                  if (hex.length === 6) {
                    color = {
                      r: parseInt(hex.substring(0, 2), 16) / 255,
                      g: parseInt(hex.substring(2, 4), 16) / 255,
                      b: parseInt(hex.substring(4, 6), 16) / 255,
                    };
                  }
                } else if (colorStr.startsWith('rgb')) {
                  const nums = colorStr.match(/\d+/g)?.map(Number) || [0, 0, 0];
                  color = {
                    r: nums[0] / 255,
                    g: nums[1] / 255,
                    b: nums[2] / 255,
                  };
                }
                variable.setValueForMode(collection.modes[0].modeId, color);
              }
              return;
            }
          }

          // --- Special handling for opacity: if value is 0-1, multiply by 100 ---
          if (lastKey === 'opacity' && typeof obj === 'number' && obj >= 0 && obj <= 1) {
            const variable = figma.variables.createVariable(variableBase, collection, 'FLOAT');
            variable.setValueForMode(collection.modes[0].modeId, Math.round(obj * 100));
            return;
          }
          // --- Special handling for pixel values ---
          if (typeof obj === 'string' && /px$/i.test(obj)) {
            const num = parseFloat(obj);
            if (!isNaN(num)) {
              const variable = figma.variables.createVariable(variableBase, collection, 'FLOAT');
              variable.setValueForMode(collection.modes[0].modeId, num);
              return;
            }
          }

          // --- Fallback to previous logic ---
          const type = detectType(obj);
          const variable = figma.variables.createVariable(variableBase, collection, type);
          if (type === 'FLOAT') {
            variable.setValueForMode(collection.modes[0].modeId, Number(obj));
          } else if (type === 'COLOR') {
            let color = { r: 0, g: 0, b: 0 };
            if (typeof obj === 'string' && obj.startsWith('#')) {
              let hex = obj.replace('#', '');
              if (hex.length === 3) hex = hex.split('').map(x => x + x).join('');
              if (hex.length === 6) {
                color = {
                  r: parseInt(hex.substring(0, 2), 16) / 255,
                  g: parseInt(hex.substring(2, 4), 16) / 255,
                  b: parseInt(hex.substring(4, 6), 16) / 255,
                };
              }
            } else if (typeof obj === 'string' && obj.startsWith('rgb')) {
              const nums = obj.match(/\d+/g)?.map(Number) || [0, 0, 0];
              color = {
                r: nums[0] / 255,
                g: nums[1] / 255,
                b: nums[2] / 255,
              };
            }
            variable.setValueForMode(collection.modes[0].modeId, color);
          } else {
            variable.setValueForMode(collection.modes[0].modeId, String(obj));
          }
        }
      }
      createVariables(data, [], collection);
      figma.notify('Variables imported successfully!');
    } catch (e) {
      figma.notify('Invalid JSON input: ' + (e instanceof Error ? e.message : String(e)));
    }
    figma.closePlugin();
  } else {
    figma.notify('Message type not recognized or missing.');
  figma.closePlugin();
  }
};
