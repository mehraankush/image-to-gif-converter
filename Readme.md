# Image to GIF Converter

A powerful Node.js library for creating animated GIFs from image collections. Supports various image formats, customizable dimensions, frame timing, and quality settings.

## 🚀 Features

- **Multiple Image Formats**: Supports JPG, PNG, BMP, GIF, and WebP
- **Customizable Dimensions**: Set any width/height for output GIFs
- **Frame Timing Control**: Adjust delay between frames in milliseconds
- **Quality Settings**: Control file size vs. quality trade-offs
- **Loop Control**: Set infinite loops or specific repeat counts
- **Automatic Directory Management**: Creates input/output folders automatically
- **Error Handling**: Comprehensive error messages and validation

## 📦 Installation

```bash
npm install image-to-gif-converter
```

## 🔧 Dependencies

- **sharp**: High-performance image processing
- **gif-encoder-2**: GIF creation and encoding
- **fs**: Node.js file system (built-in)
- **path**: Node.js path utilities (built-in)

## 📖 Usage

### Basic Import

```javascript
// ES6 Modules (recommended)
import ImageToGifConverter from 'image-to-gif-converter';

// Or using named import
import { ImageToGifConverter } from 'image-to-gif-converter';

// CommonJS (if needed)
const ImageToGifConverter = require('image-to-gif-converter');
```

### Simple Example

```javascript
import ImageToGifConverter from 'image-to-gif-converter';

async function createGif() {
    try {
        // Create converter instance
        const converter = new ImageToGifConverter();
        
        // Convert images to GIF with default settings
        const gifPath = await converter.convertToGif();
        
        console.log(`GIF created at: ${gifPath}`);
    } catch (error) {
        console.error('Error:', error.message);
    }
}

createGif();
```

### Advanced Usage with Custom Settings

```javascript
import ImageToGifConverter from 'image-to-gif-converter';

async function createCustomGif() {
    try {
        // Create converter with custom default settings
        const converter = new ImageToGifConverter({
            width: 800,
            height: 600,
            delay: 300,
            quality: 5
        });
        
        // Convert with specific filename and override settings
        const gifPath = await converter.convertToGif('my-animation.gif', {
            width: 1024,
            height: 768,
            delay: 500
        });
        
        console.log(`High-quality GIF created at: ${gifPath}`);
    } catch (error) {
        console.error('Error:', error.message);
    }
}

createCustomGif();
```

### Using Convenience Methods

```javascript
const converter = new ImageToGifConverter();

// Quick method for common settings
const fastGif = await converter.convertWithSettings('fast.gif', 300, 300, 200);

// High-quality, slow animation
const slowGif = await converter.convertWithSettings('slow.gif', 800, 600, 1000, 3);
```

### Custom Directory Paths

```javascript
import ImageToGifConverter from 'image-to-gif-converter';

// Use custom input and output directories
const converter = new ImageToGifConverter({
    inputDir: './my-photos',        // Look for images in ./my-photos/
    outputDir: './my-gifs',         // Save GIFs to ./my-gifs/
    width: 600,
    height: 400
});

// Or use absolute paths
const converter2 = new ImageToGifConverter({
    inputDir: '/Users/yourname/Pictures/source',
    outputDir: '/Users/yourname/Pictures/gifs'
});

const gifPath = await converter.convertToGif('custom-path.gif');
```

## 🏗️ Constructor Options

```javascript
const converter = new ImageToGifConverter({
    inputDir: './my-images',      // Input directory (default: './input')
    outputDir: './my-gifs',       // Output directory (default: './output')
    width: 800,                   // Output width in pixels (default: 500)
    height: 600,                  // Output height in pixels (default: 500)
    delay: 300,                   // Frame delay in milliseconds (default: 500)
    repeat: 0,                    // Loop count, 0 = infinite (default: 0)
    quality: 5                    // Compression quality 1-20, lower = better (default: 10)
});
```

## 📁 Directory Structure

The library works with directories **relative to where you run your script**. By default, it looks for:
- `./input/` - for source images  
- `./output/` - for generated GIFs

**Default structure** (when using default paths):
```
your-project/
├── input/                    # Place your source images here
│   ├── image1.jpg
│   ├── image2.png
│   └── image3.webp
├── output/                   # Generated GIFs will appear here
│   └── animated.gif
├── package.json
├── node_modules/
│   └── image-to-gif-converter/  # The installed library
└── your-script.js           # Your usage script
```

**Custom structure** (when specifying custom paths):
```
your-project/
├── my-images/               # Custom input directory
│   ├── photo1.jpg
│   └── photo2.png
├── generated-gifs/          # Custom output directory
│   └── my-animation.gif
├── package.json
└── app.js                   # Your script with custom paths
```

## 🖼️ Supported Image Formats

- **JPEG/JPG**: `.jpg`, `.jpeg`
- **PNG**: `.png`
- **BMP**: `.bmp`
- **GIF**: `.gif`
- **WebP**: `.webp`

## 📍 Understanding Paths

**Important**: All paths are relative to your **current working directory** (where you run `node your-script.js`).

### Examples:

**Scenario 1**: Running script from project root
```bash
# Your file structure:
my-project/
├── images/
│   ├── pic1.jpg
│   └── pic2.jpg
├── script.js
└── package.json

# In script.js:
const converter = new ImageToGifConverter({
    inputDir: './images',     // ✅ Correct - relative to my-project/
    outputDir: './output'     // ✅ Will create my-project/output/
});

# Run from project root:
cd my-project
node script.js              # ✅ Works correctly
```

**Scenario 2**: Running script from subdirectory
```bash
# Your file structure:
my-project/
├── images/
├── scripts/
│   └── gif-maker.js
└── package.json

# In scripts/gif-maker.js:
const converter = new ImageToGifConverter({
    inputDir: '../images',    // ✅ Go up one level, then into images/
    outputDir: '../output'    // ✅ Go up one level, then create output/
});

# Run from scripts directory:
cd my-project/scripts
node gif-maker.js           # ✅ Works correctly
```

## ⚙️ Quality Settings

| Quality | File Size | Image Quality | Use Case |
|---------|-----------|---------------|----------|
| 1-3     | Large     | Excellent     | High-quality presentations |
| 4-7     | Medium    | Very Good     | Web use, social media |
| 8-12    | Small     | Good          | General purpose |
| 13-20   | Very Small| Fair          | Email, quick sharing |

## 🔄 Method Reference

### `convertToGif(outputFileName, customOptions)`
Main conversion method.

**Parameters:**
- `outputFileName` (string, optional): Output filename (default: 'animated.gif')
- `customOptions` (object, optional): Override settings

**Returns:** Promise<string> - Path to created GIF

### `convertWithSettings(outputFileName, width, height, delayMs, quality)`
Quick method for common customizations.

**Parameters:**
- `outputFileName` (string): Output filename
- `width` (number): Custom width
- `height` (number): Custom height
- `delayMs` (number): Frame delay in milliseconds
- `quality` (number, optional): Quality 1-20 (default: 10)

### `getSettings()`
Get current converter configuration.

**Returns:** Object with current settings

### `updateSettings(newSettings)`
Update converter settings.

**Parameters:**
- `newSettings` (object): New settings to apply

## 📝 Complete Example

```javascript
import ImageToGifConverter from 'image-to-gif-converter';

async function main() {
    try {
        // Initialize converter
        const converter = new ImageToGifConverter({
            width: 600,
            height: 400,
            delay: 400,
            quality: 8
        });
        
        // Check current settings
        console.log('Current settings:', converter.getSettings());
        
        // Create basic GIF
        const basicGif = await converter.convertToGif('basic.gif');
        console.log('Basic GIF created:', basicGif);
        
        // Create high-quality GIF
        const hqGif = await converter.convertToGif('high-quality.gif', {
            width: 800,
            height: 600,
            quality: 3,
            delay: 600
        });
        console.log('High-quality GIF created:', hqGif);
        
        // Create fast, small GIF
        const fastGif = await converter.convertWithSettings('fast.gif', 300, 300, 200, 15);
        console.log('Fast GIF created:', fastGif);
        
    } catch (error) {
        console.error('Conversion failed:', error.message);
        process.exit(1);
    }
}

main();
```

## 🚨 Error Handling

The converter includes comprehensive error handling:

```javascript
try {
    const gifPath = await converter.convertToGif();
} catch (error) {
    if (error.message.includes('No valid image files found')) {
        console.error('Please add images to the input directory');
    } else if (error.message.includes('Error processing image')) {
        console.error('One of your images may be corrupted');
    } else {
        console.error('Unexpected error:', error.message);
    }
}
```

## 🔍 Troubleshooting

### Common Issues:

1. **"No valid image files found"**
   - Ensure images are in the input directory
   - Check file extensions are supported (.jpg, .png, etc.)

2. **"Error processing image"**
   - Verify image files aren't corrupted
   - Check file permissions

3. **Large file sizes**
   - Increase quality number (1-20, higher = smaller file)
   - Reduce dimensions

4. **Slow processing**
   - Reduce image dimensions
   - Use fewer images

## 📦 Publishing to NPM

To publish this library to npm (for maintainers):

```bash
# 1. Update version in package.json
npm version patch  # or minor/major

# 2. Build and test
npm run example

# 3. Publish to npm
npm publish
```

## 📄 License

MIT License - feel free to use in your projects!

## 🤝 Contributing

Contributions welcome! Please ensure all methods are properly documented with JSDoc comments.

### Development Setup

```bash
# Clone the repository
git clone https://github.com/mehraankush/image-to-gif-converter.git
cd image-to-gif-converter

# Install dependencies
npm install

# Run example
npm run example
```
