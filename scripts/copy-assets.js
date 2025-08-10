const fs = require('fs-extra');
const path = require('path');

async function copyAssets() {
  try {
    const outDir = path.join(__dirname, '..', 'out');
    const assetsDir = path.join(__dirname, '..', 'assets');
    
    // Check if out directory exists
    if (!fs.existsSync(outDir)) {
      console.error('❌ Build directory "out" not found. Run "npm run build" first.');
      process.exit(1);
    }
    
    // Clean assets directory
    if (fs.existsSync(assetsDir)) {
      await fs.remove(assetsDir);
    }
    
    // Create assets directory
    await fs.ensureDir(assetsDir);
    
    // Copy all files from out to assets
    await fs.copy(outDir, assetsDir);
    
    console.log('✅ Zendesk assets updated successfully!');
    console.log(`📁 Files copied from "${outDir}" to "${assetsDir}"`);
    
  } catch (error) {
    console.error('❌ Error copying assets:', error);
    process.exit(1);
  }
}

copyAssets();
