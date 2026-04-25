#!/bin/bash
set -e

echo "🌸 Building baby-prep..."
npm run build

echo "🚀 Deploying to GitHub Pages..."
npx gh-pages -d dist

echo "✅ Published! Visit: https://yangqingtaobeijing.github.io/baby-prep/"
