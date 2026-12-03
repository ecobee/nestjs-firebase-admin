import { Injectable } from '@nestjs/common';
import { App } from 'firebase-admin/app';
import { Database, getDatabase, Reference } from 'firebase-admin/database';
import { FirebaseApp } from '@firebase/app-types';

@Injectable()
export class FirebaseDatabaseService implements Database {
  app: FirebaseApp;
  constructor(public readonly _app: App) {}

  get database() {
    if (!this._app) {
      throw new Error('Firebase instance is undefined.');
    }
    return getDatabase(this._app);
  }

  goOffline(): void {
    return this.database.goOffline();
  }
  goOnline(): void {
    return this.database.goOnline();
  }
  ref(path?: string | Reference): Reference {
    return this.database.ref(path);
  }
  refFromURL(url: string): Reference {
    return this.database.refFromURL(url);
  }
  getRules(): Promise<string> {
    return this.database.getRules();
  }
  getRulesJSON(): Promise<object> {
    return this.database.getRulesJSON();
  }
  setRules(source: string | object | Buffer): Promise<void> {
    return this.database.setRules(source);
  }
  useEmulator(host: string, port: number): void {
    this.database.useEmulator(host, port);
  }
}
