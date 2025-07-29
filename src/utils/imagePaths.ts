/**
 * Utility to handle image paths from Airtable for dev vs build environments
 */

/**
 * Adjusts image paths from Airtable for the current environment
 * In dev: /boomtown/assets/image.webp -> /boomtown/assets/image.webp (no change)
 * In build: /boomtown/assets/image.webp -> /boomtown/assets/image.webp (no change)
 */
export function adjustImagePath(path: string): string {
  if (!path) return path;
  
  // No conversion needed - paths should remain as /boomtown/assets/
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
    if (typeof value === 'string' && value.includes('/boomtown/assets/')) {
      adjusted[key] = adjustImagePath(value);
    } else if (typeof value === 'object') {
      adjusted[key] = adjustImagePathsInConfig(value);
    }
  }
  
  return adjusted;
} 