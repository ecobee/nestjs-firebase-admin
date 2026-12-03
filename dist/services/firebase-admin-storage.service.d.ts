import { App } from 'firebase-admin/app';
import { Bucket } from '@google-cloud/storage';
export declare class FirebaseStorageService {
    readonly app: App;
    constructor(app: App);
    get storage(): import("firebase-admin/storage").Storage;
    bucket(name?: string): Bucket;
}
