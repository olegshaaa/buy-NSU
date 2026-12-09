import { ImageFormat } from "./ImageFormat.js";
import { ImageUtils } from "../utils/ImageUtils.js";

var utils = new ImageUtils();

export class Image {
    private readonly path: string;
    private readonly format: ImageFormat;
    private readonly isHttpRequest: boolean;

    constructor(path: string) {
        this.format = utils.determineFormat(path);
        this.isHttpRequest = utils.isHttpRequest(path);
        this.path = path;
    }

    public equals(other: Image): boolean {
        return this.path == other.path;
    }

    public toString(): string {
        return this.path;
    }

}
