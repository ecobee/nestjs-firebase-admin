import { App } from 'firebase-admin/app';
import { Database, Reference } from 'firebase-admin/database';
import { FirebaseApp } from '@firebase/app-types';
export declare class FirebaseDatabaseService implements Database {
    readonly _app: App;
    app: FirebaseApp;
    constructor(_app: App);
    get database(): Database;
    goOffline(): void;
    goOnline(): void;
    ref(path?: string | Reference): Reference;
    refFromURL(url: string): Reference;
    getRules(): Promise<string>;
    getRulesJSON(): Promise<object>;
    setRules(source: string | object | Buffer): Promise<void>;
    useEmulator(host: string, port: number): void;
}
