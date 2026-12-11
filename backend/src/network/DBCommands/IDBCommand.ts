export abstract class IDBCommand {
    
    public abstract execute(): Promise<void>;

}