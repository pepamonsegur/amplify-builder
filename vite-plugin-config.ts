import { execSync } from 'child_process';
import type { Plugin } from 'vite';

export default function configPlugin(): Plugin {
  let configGenerated = false;

  function generateConfigs() {
    if (configGenerated) {
      console.log('🔧 Configs already generated, skipping...');
      return;
    }

    const siteName = process.env.SITE_NAME;
    
    if (siteName) {
      console.log(`🔧 Generating configs for ${siteName}...`);
      try {
        execSync(`SITE_NAME=${siteName} npm run generate-configs`, { 
          stdio: 'inherit',
          cwd: process.cwd()
        });
        configGenerated = true;
        console.log('✅ Configs generated successfully');
      } catch (error) {
        console.error('❌ Failed to generate configs:', error);
        throw error;
      }
    } else {
      console.log('🔧 No SITE_NAME provided, skipping config generation');
    }
  }

  return {
    name: 'config-generator',
    
    config(_config, { command }) {
      // Only run in development mode
      if (command === 'serve') {
        console.log('🔧 Config hook triggered - generating configs...');
        generateConfigs();
      }
    }
  };
} 