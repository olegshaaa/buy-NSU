import { ImageFormat } from '../objects/ImageFormat.js';

export function determineImageFormat(path: string): ImageFormat {
    if( path.endsWith('.jpg') )         { return ImageFormat.JPG; }
    else if( path.endsWith('.png') )    { return ImageFormat.PNG; }
    else if( path.endsWith('.gif') )    { return ImageFormat.GIF; }
    else if( path.endsWith('.webp') )   { return ImageFormat.WEBP; }

    throw new Error(`determineImageFormat: Неизвестный формат картинки: ${path}`);
}

export function imageIsHttpRequest(path: string): boolean {
    if( 
        path.startsWith('https://') ||
        path.startsWith('http://')
    ) {
        return true;
    }

    return false;
}