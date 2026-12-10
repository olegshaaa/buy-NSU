import { ImageFormat } from "./ImageFormat.js";
import { ImageUtils } from "../utils/ImageUtils.js";

export class Image {
    private readonly path: string;
    private readonly format: ImageFormat;
    private readonly isHttpRequest: boolean;

    constructor(path: string) {
        this.format = ImageUtils.determineFormat(path);
        this.isHttpRequest = ImageUtils.isHttpRequest(path);
        this.path = path;
    }

    public equals(other: Image): boolean {
        return this.path == other.path;
    }

    public toString(): string {
        return this.path;
    }

}
