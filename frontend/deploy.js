const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting deployment process...');

// 1. Install gh-pages if not already installed
try {
  console.log('📦 Checking/installing gh-pages...');
  execSync('npm install gh-pages --save-dev', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Error installing gh-pages:', error);
  process.exit(1);
}

// 2. Update package.json with deployment config
try {
  console.log('⚙️  Updating package.json...');
  const packageJsonPath = path.join(__dirname, 'package.json');
  const packageJson = require(packageJsonPath);
  
  // Add or update deployment config
  packageJson.homepage = "https://YOUR_USERNAME.github.io/email-broadcast";
  packageJson.scripts = packageJson.scripts || {};
  packageJson.scripts.predeploy = "npm run build";
  packageJson.scripts.deploy = "gh-pages -d build";
  
  // Write back to package.json
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  
  console.log('✅ package.json updated successfully');
} catch (error) {
  console.error('❌ Error updating package.json:', error);
  process.exit(1);
}

// 3. Install dependencies
console.log('🔧 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Error installing dependencies:', error);
  process.exit(1);
}

// 4. Build the project
console.log('🏗️  Building project...');
try {
  execSync('npm run build', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Build failed:', error);
  process.exit(1);
}

// 5. Deploy to GitHub Pages
console.log('🚀 Deploying to GitHub Pages...');
try {
  execSync('npm run deploy', { stdio: 'inherit' });
  console.log('\n🎉 Deployment successful!');
  console.log('Your app should be live at: https://YOUR_USERNAME.github.io/email-broadcast');
  console.log('\n💡 Note: It might take a few minutes for the site to be available.');
  console.log('If you get a 404, wait a few minutes and refresh the page.');
} catch (error) {
  console.error('❌ Deployment failed:', error);
  process.exit(1);
}
