// Import the library (this shows how users would import it after npm install)
import ImageToGifConverter from './index.js';
// Alternative import methods that users can use:
// import { ImageToGifConverter } from './index.js';
// const ImageToGifConverter = require('./index.js'); // for CommonJS

async function runExamples() {
    const converter = new ImageToGifConverter();

    try {

        // Example 1: Basic conversion with default settings
        await converter.convertToGif('basic-animation.gif');

        // Example 2: High-quality, slow animation
        await converter.convertWithSettings(
            'high-quality.gif',
            400,  // width
            400,  // height
            800,  // delay in milliseconds (slower)
            3     // quality (better quality)
        );

        // Example 3: Small, fast animation
        await converter.convertWithSettings(
            'small-fast.gif',
            200,  // width
            200,  // height
            150,  // delay in milliseconds (faster)
            15    // quality (smaller file)
        );

        // Example 4: Square format for social media
        await converter.convertWithSettings(
            'social-media.gif',
            600,  // width
            600,  // height
            300,  // delay in milliseconds
            8     // quality
        );

        console.log('All examples completed successfully!');
        console.log('Check the output folder for your GIFs.');

    } catch (error) {
        console.error('Example failed:', error.message);
    }
}

// Custom converter class with different default settings
class FastGifConverter extends ImageToGifConverter {
    constructor() {
        super();
        // Override default options for fast, small GIFs
        this.gifOptions = {
            width: 300,
            height: 300,
            delay: 200, // 200ms
            repeat: 0,
            quality: 12
        };
    }
}

// Example using the custom converter
async function fastConversionExample() {
    console.log('\nFast GIF Converter Example');
    const fastConverter = new FastGifConverter();

    try {
        await fastConverter.convertToGif('fast-small.gif');
        console.log('Fast conversion completed');
    } catch (error) {
        console.error('Fast conversion failed:', error.message);
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    runExamples().then(() => {
        return fastConversionExample();
    });
}
export {
    runExamples,
    fastConversionExample,
    FastGifConverter
};
