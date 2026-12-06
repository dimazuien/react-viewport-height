import type { SizeLimitConfig } from 'size-limit';

// The ESM build that a consumer's bundler takes, minified and compressed with Brotli. size-limit
// leaves out the peer dependencies. CONTRIBUTING.md → "Bundle Size" says when the limit moves.
const config: SizeLimitConfig = [{ path: 'dist/index.js', limit: '230 B' }];

export default config;
