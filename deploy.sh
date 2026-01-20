#!/bin/bash

# Initialize Git
git init

# Add all files (respecting .gitignore which excludes node_modules)
git add .

# Commit changes
git commit -m "Deploy: Portfolio Update - Added Case Study, Links, and refined content"

# Rename branch to main
git branch -M main

# Add remote (removing existing if any to avoid errors)
git remote remove origin 2>/dev/null
git remote add origin https://github.com/aditya-1509/portfolio.git

# Push to GitHub
echo "Pushing to GitHub..."
git push -u origin main

echo "Deployment complete! 🚀"
