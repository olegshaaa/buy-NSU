import { ImageFormat } from '../objects/ImageFormat.js';

export class ImageUtils {

    public static determineFormat(path: string): ImageFormat {
        if( path.endsWith('.jpg') )         { return ImageFormat.JPG; }
        else if( path.endsWith('.png') )    { return ImageFormat.PNG; }
        else if( path.endsWith('.gif') )    { return ImageFormat.GIF; }
        else if( path.endsWith('.webp') )   { return ImageFormat.WEBP; }
        else if( path.endsWith('.svg') )    { return ImageFormat.SVG; }
    
        throw new Error(`determineImageFormat: Неизвестный формат картинки: ${path}`);
    }
    
    public static isHttpRequest(path: string): boolean {
        if( 
            path.startsWith('https://') ||
            path.startsWith('http://')
        ) {
            return true;
        }
    
        return false;
    }

}
