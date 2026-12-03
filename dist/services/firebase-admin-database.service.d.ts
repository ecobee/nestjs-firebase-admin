import { App } from 'firebase-admin/app';
import { Reference } from 'firebase-admin/database';
export declare class FirebaseDatabaseService {
    readonly app: App;
    constructor(app: App);
    get database(): import("firebase-admin/database").Database;
    goOffline(): void;
    goOnline(): void;
    ref(path?: string | Reference): Reference;
    refFromURL(url: string): Reference;
    getRules(): Promise<string>;
    getRulesJSON(): Promise<object>;
    setRules(source: string | object | Buffer): Promise<void>;
    useEmulator(host: string, port: number): void;
}
