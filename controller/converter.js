import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import GifEncoder from 'gif-encoder-2';

/**
 * ImageToGifConverter - Convert multiple images to animated GIF
 * 
 * A powerful Node.js library for creating animated GIFs from image collections.
 * Supports various image formats, customizable dimensions, frame timing, and quality settings.
 * 
 * @author Ankush Mehra
 * @version 1.0.0
 * 
 */

class ImageToGifConverter {
    /**
     * Initialize the converter with default settings
     * 
     * @param {Object} options - Optional configuration object
     * @param {string} options.inputDir - Input directory path (default: './input')
     * @param {string} options.outputDir - Output directory path (default: './output')
     * @param {number} options.width - Output GIF width in pixels (default: 500)
     * @param {number} options.height - Output GIF height in pixels (default: 500)
     * @param {number} options.delay - Frame delay in milliseconds (default: 500)
     * @param {number} options.repeat - Loop count, 0 = infinite (default: 0)
     * @param {number} options.quality - Compression quality 1-20, lower = better (default: 10)
     * 
     * @example
     * const converter = new ImageToGifConverter();
     * 
     * const converter = new ImageToGifConverter({
     *     width: 800,
     *     height: 600,
     *     delay: 200,
     *     quality: 5
     * });
     */

    constructor(options = {}) {
        // Set directory paths (relative to user's current working directory)
        this.inputDir = options.inputDir || './input';
        this.outputDir = options.outputDir || './output';
        
        // Set GIF conversion options
        this.gifOptions = {
            width: options.width || 500,
            height: options.height || 500,
            delay: options.delay || 500, // milliseconds
            repeat: options.repeat !== undefined ? options.repeat : 0,  // 0 = infinite loop
            quality: options.quality || 10 // 1-20, lower is better quality
        };
    }

    /**
     * Ensure input and output directories exist
     * Creates directories if they don't exist
     * 
     * @private
     */
    ensureDirectories() {
        if (!fs.existsSync(this.inputDir)) {
            fs.mkdirSync(this.inputDir, { recursive: true });
            console.log(`Created input directory: ${this.inputDir}`);
        }
        if (!fs.existsSync(this.outputDir)) {
            fs.mkdirSync(this.outputDir, { recursive: true });
            console.log(`Created output directory: ${this.outputDir}`);
        }
    }

    /**
     * Get all valid image files from input directory
     * 
     * @returns {string[]} Array of image filenames
     * @throws {Error} If no valid images found or directory can't be read
     * 
     * @example
     * const imageFiles = converter.getImageFiles();
     * console.log(`Found ${imageFiles.length} images:`, imageFiles);
     */
    getImageFiles() {
        const validExtensions = ['.jpg', '.jpeg', '.png', '.bmp', '.gif', '.webp'];

        try {
            const files = fs.readdirSync(this.inputDir)
                .filter(file => {
                    const ext = path.extname(file).toLowerCase();
                    return validExtensions.includes(ext);
                })
                .sort(); // Sort alphabetically

            if (files.length === 0) {
                throw new Error(`No valid image files found in ${this.inputDir}`);
            }

            console.log(`Found ${files.length} image files:`, files);
            return files;
        } catch (error) {
            throw new Error(`Error reading input directory: ${error.message}`);
        }
    }

    /**
     * Process and resize an image to RGBA format for GIF encoding
     * 
     * @param {string} imagePath - Path to the input image
     * @param {Object} options - Processing options
     * @param {number} options.width - Target width
     * @param {number} options.height - Target height
     * @returns {Promise<Object>} Processed image data with RGBA buffer and dimensions
     * @throws {Error} If image processing fails
     * 
     * @private
     */
    async processImage(imagePath, options) {
        try {
            const { data, info } = await sharp(imagePath)
                .resize(options.width, options.height, {
                    fit: 'cover',
                    position: 'center'
                })
                .ensureAlpha()
                .raw()
                .toBuffer({ resolveWithObject: true });

            return {
                data: data,
                width: info.width,
                height: info.height
            };
        } catch (error) {
            throw new Error(`Error processing image ${imagePath}: ${error.message}`);
        }
    }

    /**
     * Convert images to animated GIF
     * 
     * @param {string} outputFileName - Name of output GIF file (default: 'animated.gif')
     * @param {Object} customOptions - Override default settings
     * @param {number} customOptions.width - Custom width
     * @param {number} customOptions.height - Custom height
     * @param {number} customOptions.delay - Custom frame delay in milliseconds
     * @param {number} customOptions.quality - Custom quality (1-20)
     * @param {number} customOptions.repeat - Custom repeat count
     * @returns {Promise<string>} Path to the created GIF file
     * @throws {Error} If conversion fails
     * 
     * @example
     * // Basic conversion
     * const gifPath = await converter.convertToGif();
     * 
     * // Custom settings
     * const gifPath = await converter.convertToGif('my-animation.gif', {
     *     width: 800,
     *     height: 600,
     *     delay: 300,
     *     quality: 5
     * });
     */
    
    async convertToGif(outputFileName = 'animated.gif', customOptions = {}) {
        try {
            this.ensureDirectories();

            // Merge custom options with defaults
            const options = { ...this.gifOptions, ...customOptions };

            const imageFiles = this.getImageFiles();
            const outputPath = path.join(this.outputDir, outputFileName);

            console.log('Starting GIF conversion...');
            console.log(`Output dimensions: ${options.width}x${options.height}`);
            console.log(`Frame delay: ${options.delay}ms`);

            // Create GIF encoder
            const encoder = new GifEncoder(options.width, options.height, 'neuquant', true);
            encoder.setDelay(options.delay);
            encoder.setRepeat(options.repeat);
            encoder.setQuality(options.quality);

            const stream = fs.createWriteStream(outputPath);
            encoder.createReadStream().pipe(stream);

            encoder.start();

            // Process each image and add to GIF
            for (let i = 0; i < imageFiles.length; i++) {
                const imagePath = path.join(this.inputDir, imageFiles[i]);
                console.log(`Processing ${i + 1}/${imageFiles.length}: ${imageFiles[i]}`);

                const imageData = await this.processImage(imagePath, options);
                encoder.addFrame(imageData.data);
            }

            encoder.finish();

            return new Promise((resolve, reject) => {
                stream.on('finish', () => {
                    const stats = fs.statSync(outputPath);
                    console.log(`✅ GIF created successfully: ${outputPath}`);
                    console.log(`📁 File size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
                    resolve(outputPath);
                });

                stream.on('error', (error) => {
                    reject(new Error(`Error writing GIF file: ${error.message}`));
                });
            });

        } catch (error) {
            console.error('❌ Error converting images to GIF:', error.message);
            throw error;
        }
    }

    /**
     * Convert images to GIF with specific dimensions and timing
     * Convenience method for common customizations
     * 
     * @param {string} outputFileName - Name of output GIF file
     * @param {number} width - Custom width in pixels
     * @param {number} height - Custom height in pixels
     * @param {number} delayMs - Custom frame delay in milliseconds
     * @param {number} quality - Custom quality (1-20, default: 10)
     * @returns {Promise<string>} Path to the created GIF file
     * 
     * @example
     * // Create a 300x300 GIF with 200ms delays
     * const gifPath = await converter.convertWithSettings('fast.gif', 300, 300, 200);
     * 
     * // Create a high-quality 800x600 GIF with 1 second delays
     * const gifPath = await converter.convertWithSettings('slow.gif', 800, 600, 1000, 3);
     */
    async convertWithSettings(outputFileName, width, height, delayMs, quality = 10) {
        const customOptions = {
            width: width || this.gifOptions.width,
            height: height || this.gifOptions.height,
            delay: delayMs || this.gifOptions.delay,
            quality: quality
        };

        return await this.convertToGif(outputFileName, customOptions);
    }
}

export default ImageToGifConverter;