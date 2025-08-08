import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import dotenv from 'dotenv';
import { adjustImagePathsInConfig } from '../src/utils/imagePaths';

dotenv.config();

// Utility function for recursive file/directory copying
const copyRecursive = (src: string, dest: string) => {
  if (fs.statSync(src).isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(item => {
      copyRecursive(path.join(src, item), path.join(dest, item));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
};

const siteName = process.env.SITE_NAME;
const isBuildProcess = process.argv.includes('--build');
const isDevelopment = isBuildProcess ? false : (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'dev' || !process.env.NODE_ENV);

if (!siteName) {
  console.error('❌ SITE_NAME not provided');
  process.exit(1);
}

// Check if config exists, if not generate it first
const configPath = path.resolve(`src/configs/${siteName}-en.json`);
if (!fs.existsSync(configPath)) {
  console.log('📝 Config not found, generating configs first...');
  try {
    execSync(`SITE_NAME=${siteName} npx tsx scripts/generate-configs.ts --build`, { stdio: 'inherit' });
  } catch (error) {
    console.error('❌ Failed to generate configs:', error);
    if (isDevelopment) {
      console.log('🛠️ Development mode - continuing without config');
    } else {
      process.exit(1);
    }
  }
}

// Check if we need to run Vite build first
const viteBuildPath = path.resolve(`dist/${siteName}/index.html`);
if (!isBuildProcess && !fs.existsSync(viteBuildPath)) {
  console.log('📦 Running Vite build first...');
  try {
    execSync('vite build', { stdio: 'inherit' });
  } catch (error) {
    console.error('❌ Vite build failed:', error);
    process.exit(1);
  }
} else if (isBuildProcess) {
  console.log('📦 Running as part of build process, skipping Vite build...');
} else {
  console.log('📦 Vite build already exists, skipping...');
}

// Generate meta tags from config data
const generateMetaTags = (config: Record<string, unknown>, siteName: string) => {
  // Convert absolute paths to relative paths for subdirectory deployments
  const formatUrl = (url: string) => {
    if (!url) return url;
    if (url.startsWith('http')) return url;
    
    // Convert absolute paths to relative paths for subdirectory deployments
    if (url.startsWith(`/${siteName}/`)) {
      return url.replace(`/${siteName}/`, './');
    }
    if (url.startsWith('/')) {
      return url; // Keep other absolute URLs as is
    }
    return `/${url}`; // Ensure it starts with /
  };

  // Process config to convert image paths to relative format
  const processedConfig = adjustImagePathsInConfig(config) as Record<string, unknown>;
  const processedHero = processedConfig.hero as Record<string, unknown> || {};
  const processedSeo = processedConfig.seo as Record<string, unknown> || {};

  return {
    '__TITLE__': (processedSeo.title as string) || `${(processedHero.festivalName as string) || siteName.charAt(0).toUpperCase() + siteName.slice(1)} Festival`,
    '__DESCRIPTION__': (processedSeo.description as string) || `Experience the magic of ${(processedHero.festivalName as string) || siteName.charAt(0).toUpperCase() + siteName.slice(1)} Festival - the ultimate music and arts celebration`,
    '__ROBOTS__': (processedSeo.robots as string) || 'index, follow',
    '__URL__': (processedSeo.canonicalUrl as string) || formatUrl(`/${siteName}`),
    '__FAVICON__': (processedConfig.favicon as string) || '/favicon.ico',
    '__THEME_COLOR__': (processedSeo.themeColor as string) || '#FBAF00',
    '__SITE_NAME__': (processedHero.festivalName as string) || siteName.charAt(0).toUpperCase() + siteName.slice(1),
    '__LOCALE__': 'en_US',
    '__IMAGE__': formatUrl((processedSeo.image as string) || (processedHero.logoMobile as string) || `/assets/4c65e806.webp`).replace('/./', './'),
    '__IMAGE_ALT__': (processedSeo.title as string) || `${(processedHero.festivalName as string) || siteName.charAt(0).toUpperCase() + siteName.slice(1)} Festival`,
    '__TWITTER_IMAGE__': formatUrl((processedSeo.image as string) || (processedHero.logoMobile as string) || `/assets/4c65e806.webp`).replace('/./', './')
  };
};

// Fix asset paths in CSS files
const fixAssetPaths = () => {
  const assetsDir = path.resolve(`dist/${siteName}/assets`);
  if (!fs.existsSync(assetsDir)) return;

  const cssFiles = fs.readdirSync(assetsDir).filter(file => file.endsWith('.css'));
  const jsFiles = fs.readdirSync(assetsDir).filter(file => file.endsWith('.js'));
  
  // Process CSS files
  cssFiles.forEach(cssFile => {
    const cssPath = path.join(assetsDir, cssFile);
    let cssContent = fs.readFileSync(cssPath, 'utf8');
    
    // Convert absolute paths to relative paths for subdirectory deployments
    // Fix image paths - convert to relative paths
    cssContent = cssContent.replace(/url\(\/images\//g, 'url(../../images/');
    cssContent = cssContent.replace(/url\(\.\.\/\.\.\/images\//g, 'url(../../images/');
    cssContent = cssContent.replace(/url\(\.\.\/images\//g, 'url(../../images/');
    cssContent = cssContent.replace(/url\(\.\/images\//g, 'url(./images/');
    
    // Fix font paths - convert to relative paths
    cssContent = cssContent.replace(/url\(\/fonts\//g, 'url(../../fonts/');
    cssContent = cssContent.replace(/url\(\.\.\/\.\.\/fonts\//g, 'url(../../fonts/');
    cssContent = cssContent.replace(/url\(\.\.\/fonts\//g, 'url(../../fonts/');
    cssContent = cssContent.replace(/url\(assets\/fonts\//g, 'url(../../fonts/');
    cssContent = cssContent.replace(/url\(\.\/assets\/fonts\//g, 'url(../../fonts/');
    cssContent = cssContent.replace(/url\(assets\/assets\/fonts\//g, 'url(../../fonts/');
    
    // Fix font paths that are being resolved incorrectly from assets directory
    cssContent = cssContent.replace(/url\(\.\/fonts\//g, 'url(../../fonts/');
    
    // Convert festival-specific font paths to relative paths
    cssContent = cssContent.replace(new RegExp(`url\\(['"]?/${siteName}/fonts/([^'"]*?)['"]?\\)`, 'g'), 'url(\'../../fonts/$1\')');
    cssContent = cssContent.replace(new RegExp(`url\\(['"]?\\./${siteName}/fonts/([^'"]*?)['"]?\\)`, 'g'), 'url(\'../../fonts/$1\')');
    
    // Convert festival-specific asset paths to relative
    cssContent = cssContent.replace(new RegExp(`url\\(/${siteName}/assets/`, 'g'), 'url(./assets/');
    
    // Convert festival-specific image paths to generic paths
    // This handles paths like "url('./boomtown/images/boomtown_lighting.svg')" -> "url('/images/boomtown_lighting.svg')"
    cssContent = cssContent.replace(new RegExp(`url\\(['"]?\\./${siteName}/images/([^'"]*?)['"]?\\)`, 'g'), 'url(\'/images/$1\')');
    
    fs.writeFileSync(cssPath, cssContent);
  });

  // Process JS files for festival-specific image paths
  jsFiles.forEach(jsFile => {
    const jsPath = path.join(assetsDir, jsFile);
    let jsContent = fs.readFileSync(jsPath, 'utf8');
    
    // Convert festival-specific image paths to generic paths
    // This handles paths like "./boomtown/images/boomtown_video_bg.png" -> "./images/boomtown_video_bg.png"
    jsContent = jsContent.replace(new RegExp(`\\./${siteName}/images/`, 'g'), './images/');
    // Also handle absolute festival image paths used directly in markup strings
    jsContent = jsContent.replace(new RegExp(`/${siteName}/images/`, 'g'), './images/');
    
    fs.writeFileSync(jsPath, jsContent);
  });
  
  console.log('✅ Asset paths fixed in CSS and JS files');
};

const fixVideoPaths = () => {
  const assetsDir = path.resolve(`dist/${siteName}/assets`);
  if (!fs.existsSync(assetsDir)) return;

  // Check if any video files exist in the assets directory
  const videoFiles = fs.readdirSync(assetsDir).filter(file => file.endsWith('.mp4'));
  if (videoFiles.length === 0) {
    console.log('📹 No video files found, skipping video path processing');
    return;
  }

  console.log(`📹 Found ${videoFiles.length} video file(s), processing video paths...`);
  
  const cssFiles = fs.readdirSync(assetsDir).filter(file => file.endsWith('.css'));
  const jsFiles = fs.readdirSync(assetsDir).filter(file => file.endsWith('.js'));
  
  // Process CSS files for video paths
  cssFiles.forEach(cssFile => {
    const cssPath = path.join(assetsDir, cssFile);
    let cssContent = fs.readFileSync(cssPath, 'utf8');
    
    // Convert festival-specific video paths to relative paths
    cssContent = cssContent.replace(new RegExp(`url\\(['"]?/${siteName}/assets/([^'"]*?\\.mp4)['"]?\\)`, 'g'), 'url(\'./assets/$1\')');
    cssContent = cssContent.replace(new RegExp(`url\\(['"]?\\./${siteName}/assets/([^'"]*?\\.mp4)['"]?\\)`, 'g'), 'url(\'./assets/$1\')');
    
    fs.writeFileSync(cssPath, cssContent);
  });
  
  // Process JavaScript files for video paths
  jsFiles.forEach(jsFile => {
    const jsPath = path.join(assetsDir, jsFile);
    let jsContent = fs.readFileSync(jsPath, 'utf8');
    
    // Convert festival-specific video paths to relative paths in JavaScript
    jsContent = jsContent.replace(new RegExp(`videoSrc:["']/${siteName}/assets/([^"']*\\.mp4)["']`, 'g'), 'videoSrc:"./assets/$1"');
    jsContent = jsContent.replace(new RegExp(`videoSrc:["']\\./${siteName}/assets/([^"']*\\.mp4)["']`, 'g'), 'videoSrc:"./assets/$1"');
    
    fs.writeFileSync(jsPath, jsContent);
  });
  
  // Process HTML file for video paths
  const htmlPath = path.resolve(`dist/${siteName}/index.html`);
  if (fs.existsSync(htmlPath)) {
    let htmlContent = fs.readFileSync(htmlPath, 'utf8');
    
    // Fix video paths for production - convert festival-specific paths to relative paths
    htmlContent = htmlContent.replace(new RegExp(`src="/${siteName}/assets/([^"]*\\.mp4)"`, 'g'), 'src="./assets/$1"');
    htmlContent = htmlContent.replace(new RegExp(`src=\\./${siteName}/assets/([^"]*\\.mp4)"`, 'g'), 'src="./assets/$1"');
    
    fs.writeFileSync(htmlPath, htmlContent);
  }
  
  console.log('✅ Video paths fixed in CSS, JS, and HTML files');
};

// Process HTML and replace placeholders with config data
const processHtml = () => {
  const configPath = path.resolve(`src/configs/${siteName}-en.json`);
  console.log(`🔍 Processing config for: ${siteName}`);
  console.log(`📁 Config path: ${configPath}`);
  
  let config: Record<string, unknown> = {};
  
  if (fs.existsSync(configPath)) {
    try {
      config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    } catch (error) {
      console.error('❌ Failed to parse config file:', error);
      if (isDevelopment) {
        console.log('🛠️ Development mode - using default config');
        config = {
          hero: {
            festivalName: siteName.charAt(0).toUpperCase() + siteName.slice(1)
          },
          seo: {
            title: `${siteName.charAt(0).toUpperCase() + siteName.slice(1)} Festival`,
            description: `Experience the magic of ${siteName.charAt(0).toUpperCase() + siteName.slice(1)} Festival`,
            image: `/assets/4c65e806.webp`,
            themeColor: '#FBAF00',
            robots: 'index, follow',
            canonicalUrl: ''
          }
        };
      } else {
        process.exit(1);
      }
    }
  } else if (isDevelopment) {
    console.log('🛠️ Development mode - using default config');
    config = {
      hero: {
        festivalName: siteName.charAt(0).toUpperCase() + siteName.slice(1)
      },
      seo: {
        title: `${siteName.charAt(0).toUpperCase() + siteName.slice(1)} Festival`,
        description: `Experience the magic of ${siteName.charAt(0).toUpperCase() + siteName.slice(1)} Festival`,
        image: `/assets/4c65e806.webp`,
        themeColor: '#FBAF00',
        robots: 'index, follow',
        canonicalUrl: ''
      }
    };
  } else {
    console.error('❌ Config file not found and not in development mode');
    process.exit(1);
  }
  
  // Use the template file for development, Vite-generated HTML for build
  const templatePath = path.resolve('index.template.html');
  const htmlPath = path.resolve(`dist/${siteName}/index.html`);
  
  // Always use the template to ensure we have the correct placeholders
  if (fs.existsSync(templatePath)) {
    // Ensure the dist directory exists
    const distDir = path.resolve(`dist/${siteName}`);
    if (!fs.existsSync(distDir)) {
      fs.mkdirSync(distDir, { recursive: true });
    }
    fs.copyFileSync(templatePath, htmlPath);
    console.log('📋 Copied template to index.html');
  } else {
    console.error('❌ Template file not found');
    process.exit(1);
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  
  // Generate meta tags using the inline function
  const replacements = generateMetaTags(config, siteName);
  console.log(`🎯 Generated replacements:`, replacements);
  
  Object.entries(replacements).forEach(([placeholder, value]) => {
    html = html.replace(new RegExp(placeholder, 'g'), value);
  });
  
  // Replace development script with production assets
  if (!isDevelopment) {
    // Find the Vite-generated assets
    const assetsDir = path.resolve(`dist/${siteName}/assets`);
    if (fs.existsSync(assetsDir)) {
      const jsFiles = fs.readdirSync(assetsDir).filter(file => file.endsWith('.js'));
      const cssFiles = fs.readdirSync(assetsDir).filter(file => file.endsWith('.css'));
      
      // Replace the development script with production assets
      let scriptTags = '';
      jsFiles.forEach(jsFile => {
        scriptTags += `    <script type="module" crossorigin src="./assets/${jsFile}"></script>\n`;
      });
      cssFiles.forEach(cssFile => {
        scriptTags += `    <link rel="stylesheet" crossorigin href="./assets/${cssFile}">\n`;
      });
      
      // Remove the development script and add production assets
      html = html.replace(/<script type="module" src="\/src\/main\.tsx"><\/script>/g, scriptTags);
    }
  }
  
  // Only apply path transformations for local development
  if (isDevelopment) {
    // Convert absolute paths to relative paths for local serving
    html = html.replace(new RegExp(`/${siteName}/`, 'g'), './');
    
    // Fix common assets paths (images, fonts)
    html = html.replace(/url\(\.\.\/images\//g, 'url(../../images/');
    html = html.replace(/url\(\.\.\/fonts\//g, 'url(../../fonts/');
    html = html.replace(/url\(\.\/assets\/fonts\//g, 'url(../../fonts/');
  } else {
    // For build mode, ensure JavaScript paths are correct (Vite should have handled this)
    console.log('📦 Build mode: Using Vite-generated JavaScript paths');
  }
  
  // Also process CSS files directly to fix asset paths
  const cssFiles = fs.readdirSync(path.resolve(`dist/${siteName}/assets`))
    .filter(file => file.endsWith('.css'));
  
  for (const cssFile of cssFiles) {
    const cssPath = path.resolve(`dist/${siteName}/assets/${cssFile}`);
    let cssContent = fs.readFileSync(cssPath, 'utf8');
    
    // Only apply path transformations for local development
    if (isDevelopment) {
      // Convert absolute paths to relative paths for local serving
      cssContent = cssContent.replace(new RegExp(`/${siteName}/`, 'g'), './');
      
      // Fix common assets paths (images, fonts)
      cssContent = cssContent.replace(/url\(\.\.\/images\//g, 'url(../../images/');
      cssContent = cssContent.replace(/url\(\.\.\/fonts\//g, 'url(../../fonts/');
      cssContent = cssContent.replace(/url\(\.\/assets\/fonts\//g, 'url(../../fonts/');
    } else {
      // For build mode, keep Vite-generated paths
      console.log('📦 Build mode: Keeping Vite-generated CSS paths');
    }
    
    fs.writeFileSync(cssPath, cssContent);
  }
  
  // Write to the appropriate directory
  const outputPath = path.resolve(`dist/${siteName}/index.html`);
  console.log(`📝 Writing to: ${outputPath}`);
  console.log(`📄 File exists before write: ${fs.existsSync(outputPath)}`);
  fs.writeFileSync(outputPath, html);
  console.log(`📄 File exists after write: ${fs.existsSync(outputPath)}`);
  console.log(`📄 File size after write: ${fs.statSync(outputPath).size} bytes`);
  console.log(`✅ HTML processed with config data for ${siteName}`);
};

const copyAssets = () => {
  const sourceDir = path.resolve(`public/${siteName}/assets`);
  const targetDir = path.resolve(`dist/${siteName}/assets`);
  const viteAssetsDir = path.resolve(`dist/${siteName}/${siteName}/assets`);

  if (!fs.existsSync(sourceDir)) {
    console.warn(`⚠️ No specific assets found for ${siteName}`);
    return;
  }

  // Check if Vite already copied the assets automatically
  if (fs.existsSync(viteAssetsDir)) {
    console.log(`✅ Vite already copied assets for ${siteName}, skipping manual copy`);
    return;
  }

  // Clean destination folder if it already exists
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }

  fs.mkdirSync(targetDir, { recursive: true });



  // Copy only the content from public/assets/[festival]
  fs.readdirSync(sourceDir).forEach(item => {
    const src = path.join(sourceDir, item);
    const dest = path.join(targetDir, item);
    copyRecursive(src, dest);
  });

  // Copy global favicon if it exists
  const faviconPath = path.resolve('public/favicon.ico');
  if (fs.existsSync(faviconPath)) {
    fs.copyFileSync(faviconPath, path.resolve(`dist/${siteName}/favicon.ico`));
  }

  console.log(`✅ Assets for '${siteName}' copied to dist/${siteName}/assets`);
};

// Copy common assets (images, fonts) to root of dist
const copyCommonAssets = () => {
  const publicAssetsDir = path.resolve('public');
  const distRoot = path.resolve('dist');

  if (!fs.existsSync(distRoot)) {
    fs.mkdirSync(distRoot, { recursive: true });
  }

  const commonDirs = ['images', 'fonts'];
  commonDirs.forEach(dir => {
    const srcDir = path.join(publicAssetsDir, dir);
    const destDir = path.join(distRoot, dir);

    if (fs.existsSync(srcDir)) {
      console.log(`📁 Copying common "${dir}" to dist/`);

      copyRecursive(srcDir, destDir);
    }
  });
};

// Save and restore JS/CSS files around copyAssets
let savedJsCssFiles: string[] = [];

const saveJsCssFiles = () => {
  const viteAssetsDir = path.resolve(`dist/${siteName}/assets`);
  savedJsCssFiles = [];

  if (fs.existsSync(viteAssetsDir)) {
    fs.readdirSync(viteAssetsDir).forEach(file => {
      if (file.endsWith('.js') || file.endsWith('.css')) {
        const src = path.join(viteAssetsDir, file);
        const tempDir = path.resolve(`dist/${siteName}/temp_assets`);
        
        if (!fs.existsSync(tempDir)) {
          fs.mkdirSync(tempDir, { recursive: true });
        }
        
        const dest = path.join(tempDir, file);
        fs.copyFileSync(src, dest);
        savedJsCssFiles.push(file);
      }
    });
  }
  
  if (savedJsCssFiles.length > 0) {
    console.log(`✅ Saved ${savedJsCssFiles.length} JS/CSS files for ${siteName}`);
  }
};

const restoreJsCssFiles = () => {
  const viteAssetsDir = path.resolve(`dist/${siteName}/assets`);
  const tempDir = path.resolve(`dist/${siteName}/temp_assets`);

  if (fs.existsSync(tempDir) && savedJsCssFiles.length > 0) {
    savedJsCssFiles.forEach(file => {
      const src = path.join(tempDir, file);
      const dest = path.join(viteAssetsDir, file);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
      }
    });
    
    // Clean up temp directory
    fs.rmSync(tempDir, { recursive: true, force: true });
    console.log(`✅ Restored ${savedJsCssFiles.length} JS/CSS files for ${siteName}`);
  }
};

// Move festival assets from nested to main directory
const moveFestivalAssets = () => {
  const nestedAssetsDir = path.resolve(`dist/${siteName}/${siteName}/assets`);
  const mainAssetsDir = path.resolve(`dist/${siteName}/assets`);
  
  if (fs.existsSync(nestedAssetsDir)) {
    console.log(`📦 Moving festival assets from nested directory to main assets directory`);
    
    if (!fs.existsSync(mainAssetsDir)) {
      fs.mkdirSync(mainAssetsDir, { recursive: true });
    }
    
    fs.readdirSync(nestedAssetsDir).forEach(item => {
      const src = path.join(nestedAssetsDir, item);
      const dest = path.join(mainAssetsDir, item);
      copyRecursive(src, dest);
    });
    
    fs.rmSync(path.resolve(`dist/${siteName}/${siteName}`), { recursive: true, force: true });
    console.log(`✅ Festival assets moved and nested directory removed`);
  }
};

// Copy festival-specific images and fonts for relative paths
const copyImagesToFestival = () => {
  const publicImagesDir = path.resolve(`public/${siteName}/images`);
  const festivalImagesDir = path.resolve(`dist/${siteName}/images`);
  
  const publicFontsDir = path.resolve(`public/${siteName}/fonts`);
  const festivalFontsDir = path.resolve(`dist/${siteName}/fonts`);

  if (fs.existsSync(publicImagesDir)) {
    console.log(`📁 Copying images to ${siteName} directory for relative paths`);
    
    if (!fs.existsSync(festivalImagesDir)) {
      fs.mkdirSync(festivalImagesDir, { recursive: true });
    }
    
    copyRecursive(publicImagesDir, festivalImagesDir);
  }

  if (fs.existsSync(publicFontsDir)) {
    console.log(`📁 Copying fonts to ${siteName} directory for relative paths`);
    
    if (!fs.existsSync(festivalFontsDir)) {
      fs.mkdirSync(festivalFontsDir, { recursive: true });
    }
    
    copyRecursive(publicFontsDir, festivalFontsDir);
  }
};

// Clean up duplicated festival directories that Vite copied
const cleanDuplicatedFestivals = () => {
  const festivalDirs = ['boomtown', 'hospitality', 'hospitalityweekender', 'template'];
  const distFestivalDir = path.resolve(`dist/${siteName}`);
  
  if (fs.existsSync(distFestivalDir)) {
    // Remove duplicated festival directories
    festivalDirs.forEach(festival => {
      const duplicatedDir = path.join(distFestivalDir, festival);
      if (fs.existsSync(duplicatedDir) && festival !== siteName) {
        console.log(`🗑️ Removing duplicated festival directory: ${festival}`);
        fs.rmSync(duplicatedDir, { recursive: true, force: true });
      }
    });
    
    // Remove duplicated fonts and images directories inside the festival
    // DISABLED: We need to preserve festival-specific images and fonts for relative paths
    // const commonDirs = ['fonts', 'images'];
    // commonDirs.forEach(dir => {
    //   const duplicatedDir = path.join(distFestivalDir, dir);
    //   if (fs.existsSync(duplicatedDir)) {
    //     console.log(`🗑️ Removing duplicated ${dir} directory inside ${siteName}`);
    //     fs.rmSync(duplicatedDir, { recursive: true, force: true });
    //   }
    // });
  }
};

// Execute build pipeline
saveJsCssFiles();
copyAssets();
restoreJsCssFiles();
processHtml();
copyCommonAssets();
copyImagesToFestival();
moveFestivalAssets();
cleanDuplicatedFestivals();
fixAssetPaths();
fixVideoPaths();

console.log(`✅ Assets copied to: dist/${siteName}/assets/`);
console.log(`✅ HTML processed with meta tags at: dist/${siteName}/index.html`);
console.log(`✅ Common assets copied to dist root`);
console.log(`✅ Festival assets moved to main directory`);
console.log(`✅ Cleaned up duplicated festival directories`);
console.log(`✅ Video paths fixed for production`);