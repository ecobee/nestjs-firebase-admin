import { Injectable } from '@nestjs/common';
import { App } from 'firebase-admin/app';
import {
  BulkWriter,
  BulkWriterOptions,
  BundleBuilder,
  CollectionGroup,
  CollectionReference,
  DocumentReference,
  DocumentSnapshot,
  Firestore,
  getFirestore,
  ReadOptions,
  Settings,
  Transaction,
  WriteBatch,
} from 'firebase-admin/firestore';

@Injectable()
export class FirebaseFirestoreService {
  constructor(public readonly app: App) {}

  get databaseId(): string {
    return this.firestore.databaseId;
  }

  get firestore(): Firestore {
    if (!this.app) {
      throw new Error('Firebase instance is undefined.');
    }
    return getFirestore(this.app);
  }

  settings(settings: Settings): void {
    return this.firestore.settings(settings);
  }

  collection(collectionPath: string): CollectionReference {
    return this.firestore.collection(collectionPath);
  }

  doc(documentPath: string): DocumentReference {
    return this.firestore.doc(documentPath);
  }

  collectionGroup(collectionId: string): CollectionGroup {
    return this.firestore.collectionGroup(collectionId);
  }

  getAll(...documentRefsOrReadOptions: (DocumentReference | ReadOptions)[]): Promise<DocumentSnapshot[]> {
    return this.firestore.getAll(...documentRefsOrReadOptions);
  }

  terminate(): Promise<void> {
    return this.firestore.terminate();
  }

  listCollections(): Promise<CollectionReference[]> {
    return this.firestore.listCollections();
  }

  runTransaction<T>(
    updateFunction: (transaction: Transaction) => Promise<T>,
    transactionOptions?: { maxAttempts?: number },
  ): Promise<T> {
    return this.firestore.runTransaction(updateFunction, transactionOptions);
  }

  batch(): WriteBatch {
    return this.firestore.batch();
  }

  bulkWriter(options?: BulkWriterOptions): BulkWriter {
    return this.firestore.bulkWriter(options);
  }

  bundle(bundleId?: string): BundleBuilder {
    return this.firestore.bundle(bundleId);
  }

  recursiveDelete(
    ref: CollectionReference<unknown> | DocumentReference<unknown>,
    bulkWriter?: BulkWriter,
  ): Promise<void> {
    return this.firestore.recursiveDelete(ref, bulkWriter);
  }
}
