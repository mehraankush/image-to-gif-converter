// Main entry point for the image-to-gif-converter npm library
import ImageToGifConverter from './controller/converter.js';

// Export the main class as default
export default ImageToGifConverter;

// Named exports for convenience
export { ImageToGifConverter };

// Re-export everything from the converter module
export * from './controller/converter.js';
