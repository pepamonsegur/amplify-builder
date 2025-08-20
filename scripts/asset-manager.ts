import axios from 'axios';
import { createHash } from 'crypto';
import { writeFileSync, readFileSync, existsSync, mkdirSync, readdirSync, unlinkSync, statSync } from 'fs';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));

interface AssetRegistry {
  festival: string;
  lastUpdated: string;
  files: Record<string, string>;
}

export class AssetManager {
  private baseDir: string;
  private registryPath: string;
  private registry: AssetRegistry;

  constructor(festival: string) {
    this.baseDir = join(__dirname, '..', 'public', festival, 'assets');
    this.registryPath = join(this.baseDir, 'asset-registry.json');
    
    this.ensureDirectories();
    this.registry = this.loadRegistry(festival);
  }

  private ensureDirectories(): void {
    mkdirSync(this.baseDir, { recursive: true });
  }

  private loadRegistry(festival: string): AssetRegistry {
    if (existsSync(this.registryPath)) {
      try {
        return JSON.parse(readFileSync(this.registryPath, 'utf-8'));
      } catch {
        console.warn(`⚠️ Failed to load registry for ${festival}, creating new one`);
      }
    }

    return {
      festival,
      lastUpdated: new Date().toISOString(),
      files: {}
    };
  }

  private saveRegistry(): void {
    this.registry.lastUpdated = new Date().toISOString();
    writeFileSync(this.registryPath, JSON.stringify(this.registry, null, 2));
  }

  private async downloadFile(url: string): Promise<Buffer> {
    try {
      console.log(`📥 Downloading: ${url}`);
      const response = await axios.get(url, {
        responseType: 'arraybuffer',
        timeout: 30000,
        maxRedirects: 5
      });
      return Buffer.from(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const statusCode = error.response?.status || 'unknown';
        console.error(`❌ Failed to download ${url}: HTTP ${statusCode}`);
      } else {
        console.error(`❌ Failed to download ${url}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
      throw error;
    }
  }

  private async processImage(buffer: Buffer, ext: string, maxSize: number = 2 * 1024 * 1024, isFavicon: boolean = false): Promise<{ outBuffer: Buffer, outExt: string, dimensions?: { width: number, height: number } } > {
    const bufferString = buffer.toString('utf8', 0, Math.min(100, buffer.length));
    
    if (ext === '.svg' || bufferString.trim().startsWith('<svg') || bufferString.includes('<?xml') && bufferString.includes('<svg')) {
      return { outBuffer: buffer, outExt: '.svg' };
    }
    
    let image = sharp(buffer);
    let metadata = await image.metadata();
    let dimensions = metadata.width && metadata.height ? { width: metadata.width, height: metadata.height } : undefined;
    
    if (buffer.length > maxSize && metadata.width && metadata.height) {
      const aspectRatio = metadata.width / metadata.height;
      let newWidth = metadata.width;
      let newHeight = metadata.height;
      if (metadata.width > 1920) {
        newWidth = 1920;
        newHeight = Math.round(1920 / aspectRatio);
      }
      if (newHeight > 1080) {
        newHeight = 1080;
        newWidth = Math.round(1080 * aspectRatio);
      }
      image = image.resize(newWidth, newHeight, { fit: 'inside', withoutEnlargement: true });
      metadata = await image.metadata();
      dimensions = metadata.width && metadata.height ? { width: metadata.width, height: metadata.height } : undefined;
    }
    
    if (isFavicon) {
      const outBuffer = await image.png().toBuffer();
      return { outBuffer, outExt: '.png', dimensions };
    } else {
      const outBuffer = await image.webp({ quality: 85 }).toBuffer();
      return { outBuffer, outExt: '.webp', dimensions };
    }
  }

  private getFileHash(buffer: Buffer): string {
    return createHash('sha256').update(buffer).digest('hex').substring(0, 8);
  }

  public async processUrl(url: string, isFavicon: boolean = false): Promise<string | null> {
    if (!url.includes('airtableusercontent.com')) {
      return null;
    }
    if (this.registry.files[url]) {
      const existingFile = this.registry.files[url];
      const filePath = join(this.baseDir, existingFile);
      if (existsSync(filePath)) {
        console.log(`✅ File already exists: ${existingFile}`);
        return `/${this.registry.festival}/assets/${existingFile}`;
      } else {
        console.warn(`⚠️ Registry entry exists but file missing: ${existingFile}`);
        delete this.registry.files[url];
      }
    }
    try {
      const buffer = await this.downloadFile(url);
      const ext = extname(url).toLowerCase();
      const { outBuffer, outExt } = await this.processImage(buffer, ext, 2 * 1024 * 1024, isFavicon);
      const hash = this.getFileHash(outBuffer);
      const filename = `${hash}${outExt}`;
      const filePath = join(this.baseDir, filename);
      writeFileSync(filePath, outBuffer);
      this.registry.files[url] = filename;
      this.saveRegistry();
      console.log(`✅ Processed: ${filename} (${(outBuffer.length / 1024 / 1024).toFixed(1)}MB)${isFavicon ? ' as PNG' : ' as WebP'}`);
      return `/${this.registry.festival}/assets/${filename}`;
    } catch (error) {
      console.error(`❌ Failed to process ${url}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return null;
    }
  }

  public async processUrls(urls: string[], faviconUrl?: string): Promise<Record<string, string>> {
    const urlMappings: Record<string, string> = {};
    const uniqueUrls = [...new Set(urls)];
    console.log(`🔄 Processing ${uniqueUrls.length} unique URLs...`);
    for (const url of uniqueUrls) {
      const isFavicon = faviconUrl === url;
      const localPath = await this.processUrl(url, isFavicon);
      if (localPath) {
        urlMappings[url] = localPath;
      }
    }
    return urlMappings;
  }

  public async processVideoUrl(url: string): Promise<string | null> {
    const isDevelopment = process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'dev' || !process.env.NODE_ENV;
    
    if (!url.includes('airtableusercontent.com')) {
      return null;
    }
    if (this.registry.files[url]) {
      const existingFile = this.registry.files[url];
      const filePath = join(this.baseDir, existingFile);
      if (existsSync(filePath)) {
        console.log(`✅ Video already exists: ${existingFile}`);
        return isDevelopment ? `/${this.registry.festival}/assets/${existingFile}` : `/assets/${existingFile}`;
      } else {
        console.warn(`⚠️ Registry entry exists but file missing: ${existingFile}`);
        delete this.registry.files[url];
      }
    }
    try {
      const buffer = await this.downloadFile(url);
      const ext = extname(url).toLowerCase();
      
      // Check if it's a video file
      if (ext === '.mp4' || ext === '.mov' || ext === '.avi' || ext === '.webm') {
        const hash = this.getFileHash(buffer);
        const filename = `${hash}${ext}`;
        const filePath = join(this.baseDir, filename);
        writeFileSync(filePath, buffer);
        this.registry.files[url] = filename;
        this.saveRegistry();
        console.log(`✅ Video processed: ${filename} (${(buffer.length / 1024 / 1024).toFixed(1)}MB)`);
        return isDevelopment ? `/${this.registry.festival}/assets/${filename}` : `/assets/${filename}`;
      }
      
      // Check for MP4 content without extension
      if (!ext || ext === '') {
        const bufferString = buffer.toString('utf8', 0, Math.min(100, buffer.length));
        if (bufferString.includes('ftyp') || buffer.length > 1024 * 1024) { // Likely MP4
          const hash = this.getFileHash(buffer);
          const filename = `${hash}.mp4`;
          const filePath = join(this.baseDir, filename);
          writeFileSync(filePath, buffer);
          this.registry.files[url] = filename;
          this.saveRegistry();
          console.log(`✅ Video processed: ${filename} (${(buffer.length / 1024 / 1024).toFixed(1)}MB)`);
          return isDevelopment ? `/${this.registry.festival}/assets/${filename}` : `/assets/${filename}`;
        }
      }
      
      console.warn(`⚠️ URL doesn't appear to be a video file: ${url}`);
      return null;
    } catch (error) {
      console.error(`❌ Failed to process video ${url}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return null;
    }
  }

  public extractUrlsFromConfig(config: unknown): string[] {
    const configString = JSON.stringify(config);
    const urlRegex = /https:\/\/[^"]*airtableusercontent\.com[^"]*/g;
    const matches = configString.match(urlRegex);
    if (matches) {
      return [...new Set(matches)];
    }
    return [];
  }

  public replaceUrlsInConfig<T>(config: T, urlMappings: Record<string, string>): T {
    const configString = JSON.stringify(config);
    let updatedString = configString;
    Object.entries(urlMappings).forEach(([originalUrl, localPath]) => {
      const escapedUrl = originalUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escapedUrl, 'g');
      updatedString = updatedString.replace(regex, localPath);
    });
    return JSON.parse(updatedString);
  }

  public cleanupOrphanedFiles(): void {
    const registryFiles = new Set(Object.values(this.registry.files));
    const actualFiles = readdirSync(this.baseDir).filter(f => f !== 'asset-registry.json');
    let removedCount = 0;
    for (const file of actualFiles) {
      if (!registryFiles.has(file)) {
        const filePath = join(this.baseDir, file);
        unlinkSync(filePath);
        console.log(`🗑️ Removed orphaned file: ${file}`);
        removedCount++;
      }
    }
    if (removedCount > 0) {
      console.log(`✅ Cleaned up ${removedCount} orphaned files`);
    }
  }

  public getStats(): { totalFiles: number; totalSize: number } {
    const files = Object.values(this.registry.files);
    const totalSize = files.reduce((sum, filename) => {
      const filePath = join(this.baseDir, filename);
      if (existsSync(filePath)) {
        const stats = statSync(filePath);
        return sum + stats.size;
      }
      return sum;
    }, 0);
    return {
      totalFiles: files.length,
      totalSize
    };
  }
} 