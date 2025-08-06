/**
 * Utility to handle image paths from Airtable for dev vs build environments
 */

/**
 * List of supported festivals - hardcoded for build compatibility
 */
const SUPPORTED_FESTIVALS = ['boomtown', 'hospitality', 'hospitalityweekender', 'template'];

/**
 * Adjusts image paths from Airtable for the current environment
 * Converts absolute paths to relative paths for subdirectory deployments
 * In dev: /festival-name/assets/image.webp -> ./assets/image.webp
 * In build: /festival-name/assets/image.webp -> ./assets/image.webp
 */
export function adjustImagePath(path: string): string {
  if (!path) return path;
  
  // Convert absolute paths to relative paths
  // Remove the leading slash and festival name to make paths relative
  for (const festival of SUPPORTED_FESTIVALS) {
    if (path.startsWith(`/${festival}/`)) {
      return path.replace(`/${festival}/`, './');
    }
  }
  
  return path;
}

/**
 * Adjusts all image paths in a config object recursively
 */
export function adjustImagePathsInConfig(config: unknown): unknown {
  if (!config || typeof config !== 'object') return config;
  
  if (Array.isArray(config)) {
    return config.map(item => adjustImagePathsInConfig(item));
  }
  
  const adjusted = { ...config } as Record<string, unknown>;
  
  for (const [key, value] of Object.entries(adjusted)) {
    if (typeof value === 'string' && isAssetPath(value)) {
      adjusted[key] = adjustImagePath(value);
    } else if (typeof value === 'object') {
      adjusted[key] = adjustImagePathsInConfig(value);
    }
  }
  
  return adjusted;
}

/**
 * Check if a string is an asset path that needs to be converted
 */
function isAssetPath(value: string): boolean {
  // Don't convert video paths - they need to stay festival-specific
  if (value.includes('.mp4') || value.includes('.mov') || value.includes('.avi') || value.includes('.webm')) {
    return false;
  }
  
  return SUPPORTED_FESTIVALS.some(festival => 
    value.includes(`/${festival}/assets/`)
  );
}

/**
 * Get the list of supported festivals
 */
export function getSupportedFestivalsList(): readonly string[] {
  return SUPPORTED_FESTIVALS;
}

/**
 * Add a new festival to the supported list
 */
export function addSupportedFestival(festivalName: string): void {
  if (!SUPPORTED_FESTIVALS.includes(festivalName)) {
    SUPPORTED_FESTIVALS.push(festivalName);
  }
} 