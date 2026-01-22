// See all configuration options: https://remotion.dev/docs/config
// Each option also is available as a CLI flag: https://remotion.dev/docs/cli

// Note: When using the Node.JS APIs, the config file doesn't apply. Instead, pass options directly to the APIs

import { Config } from "@remotion/cli/config";

// Use PNG for better quality (especially for text, sharp edges, and SVG)
Config.setVideoImageFormat("png");
// Set JPEG quality to maximum (for fallback)
Config.setJpegQuality(100);
// Use better pixel format for quality
Config.setPixelFormat("yuv444p");
