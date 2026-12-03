import { App } from 'firebase-admin/app';
import { BulkWriter, BulkWriterOptions, BundleBuilder, CollectionGroup, CollectionReference, DocumentReference, DocumentSnapshot, Firestore, ReadOptions, Settings, Transaction, WriteBatch } from 'firebase-admin/firestore';
export declare class FirebaseFirestoreService {
    readonly app: App;
    constructor(app: App);
    get databaseId(): string;
    get firestore(): Firestore;
    settings(settings: Settings): void;
    collection(collectionPath: string): CollectionReference;
    doc(documentPath: string): DocumentReference;
    collectionGroup(collectionId: string): CollectionGroup;
    getAll(...documentRefsOrReadOptions: (DocumentReference | ReadOptions)[]): Promise<DocumentSnapshot[]>;
    terminate(): Promise<void>;
    listCollections(): Promise<CollectionReference[]>;
    runTransaction<T>(updateFunction: (transaction: Transaction) => Promise<T>, transactionOptions?: {
        maxAttempts?: number;
    }): Promise<T>;
    batch(): WriteBatch;
    bulkWriter(options?: BulkWriterOptions): BulkWriter;
    bundle(bundleId?: string): BundleBuilder;
    recursiveDelete(ref: CollectionReference<unknown> | DocumentReference<unknown>, bulkWriter?: BulkWriter): Promise<void>;
}
