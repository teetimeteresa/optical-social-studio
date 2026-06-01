#!/bin/bash
# Setup script for GitHub authentication & push
# Run this once on the sandbox to configure Git credentials

echo "Setting up GitHub credentials..."

# Check if GITHUB_TOKEN is available in env
if [ -n "$GITHUB_TOKEN" ]; then
  echo "Using GITHUB_TOKEN from environment"
  cd /home/team/shared/optical-social-studio
  git remote set-url origin "https://teetimeteresa:${GITHUB_TOKEN}@github.com/teetimeteresa/optical-social-studio.git"
  git push -u origin main
  echo "Push complete!"
elif [ -f ~/.ssh/id_ed25519.pub ]; then
  echo "Using SSH key"
  cd /home/team/shared/optical-social-studio
  git remote set-url origin git@github.com:teetimeteresa/optical-social-studio.git
  git push -u origin main
  echo "Push complete!"
else
  echo "No GitHub credentials available."
  echo ""
  echo "To push manually, run these commands in the project directory:"
  echo ""
  echo "  cd /home/team/shared/optical-social-studio"
  echo "  git remote add origin https://github.com/teetimeteresa/optical-social-studio.git"
  echo "  git push -u origin main"
  echo ""
  echo "You'll be prompted for your GitHub username and password (use a personal access token)."
  echo "Create a token at: https://github.com/settings/tokens"
fi