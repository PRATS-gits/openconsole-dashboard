#!/bin/bash

# 🛠️ Shadcn Component Import Fixer
# Automatically fixes motion/react imports to framer-motion for components installed from registries

echo "🔍 Scanning for motion/react imports..."

# Find all files with motion/react imports
FILES=$(grep -r "from ['\"]motion/react['\"]" src/components --include="*.tsx" --include="*.ts" -l 2>/dev/null)

if [ -z "$FILES" ]; then
    echo "✅ No motion/react imports found!"
    exit 0
fi

echo "📝 Found files with motion/react imports:"
echo "$FILES"

# Fix each file
for file in $FILES; do
    echo "🔧 Fixing imports in: $file"
    sed -i 's/from "motion\/react"/from "framer-motion"/g' "$file"
    sed -i "s/from 'motion\/react'/from 'framer-motion'/g" "$file"
done

echo "✅ All motion/react imports have been fixed to use framer-motion!"
echo ""
echo "🏗️ Running build test to verify fixes..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful! All imports fixed correctly."
else
    echo "❌ Build failed. Please check the output above for errors."
    exit 1
fi
