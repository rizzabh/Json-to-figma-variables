#!/bin/bash

# Figma Plugin Deployment Script

echo "🚀 Preparing Figma plugin for deployment..."

# Build the plugin
echo "📦 Building plugin..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

# Create deployment directory
echo "📁 Creating deployment package..."
mkdir -p dist

# Copy essential files
cp manifest.json dist/
cp code.js dist/
cp ui.html dist/
cp README.md dist/

# Copy any icon files if they exist
if [ -f "icon.png" ]; then
    cp icon.png dist/
fi

# Create zip file for distribution
echo "🗜️  Creating distribution zip..."
cd dist
zip -r ../figma-json-variables-plugin.zip .
cd ..

# Clean up
rm -rf dist

echo "✅ Plugin packaged successfully!"
echo "📦 Distribution file: figma-json-variables-plugin.zip"
echo ""
echo "🎯 Next steps:"
echo "1. Test the plugin thoroughly in Figma development mode"
echo "2. For public release: Submit to Figma Community via Figma app"
echo "3. For private sharing: Send the zip file to team members"
echo "4. For organization: Contact Figma Enterprise support"
