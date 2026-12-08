import { ImageFormat } from "./ImageFormat.js";
import { determineImageFormat, imageIsHttpRequest } from "../utils/ImageUtils.js";

export class Image {
    private readonly path: string;
    private readonly format: ImageFormat;
    private readonly isHttpRequest: boolean;

    constructor(path: string) {
        this.format = determineImageFormat(path);
        this.isHttpRequest = imageIsHttpRequest(path);
        this.path = path;
    }

    public equals(other: Image): boolean {
        return this.path == other.path;
    }

    public toString(): string {
        return this.path;
    }

}
