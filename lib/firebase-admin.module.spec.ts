import { Test, TestingModule } from '@nestjs/testing';
import { deleteApp, getApps } from 'firebase-admin/app';
import { FirebaseAdminModule } from './firebase-admin.module';
import {
  FirebaseAuthenticationService,
  FirebaseDatabaseService,
  FirebaseFirestoreService,
  FirebaseMessagingService,
  FirebaseRemoteConfigService,
  FirebaseStorageService,
} from './services';

describe('FirebaseAdminModule', () => {
  afterEach(async () => {
    await Promise.all(getApps().map((app) => deleteApp(app)));
  });

  describe('forRoot', () => {
    let moduleRef: TestingModule;

    beforeEach(async () => {
      moduleRef = await Test.createTestingModule({
        imports: [
          FirebaseAdminModule.forRoot({
            projectId: 'nestjs-firebase-admin-for-test',
          }),
        ],
      }).compile();
    });

    it('should create and provide all Firebase services', () => {
      expect(FirebaseAdminModule).toBeDefined();
      expect(moduleRef.get(FirebaseAuthenticationService)).toBeDefined();
      expect(moduleRef.get(FirebaseDatabaseService)).toBeDefined();
      expect(moduleRef.get(FirebaseFirestoreService)).toBeDefined();
      expect(moduleRef.get(FirebaseMessagingService)).toBeDefined();
      expect(moduleRef.get(FirebaseRemoteConfigService)).toBeDefined();
      expect(moduleRef.get(FirebaseStorageService)).toBeDefined();
    });
  });

  describe('forRootAsync', () => {
    let moduleRef: TestingModule;

    beforeEach(async () => {
      moduleRef = await Test.createTestingModule({
        imports: [
          FirebaseAdminModule.forRootAsync({
            imports: [],
            useFactory: () => ({
              projectId: 'nestjs-firebase-admin-for-test',
            }),
          }),
        ],
      }).compile();
    });

    it('should create and provide all Firebase services', () => {
      expect(FirebaseAdminModule).toBeDefined();
      expect(moduleRef.get(FirebaseAuthenticationService)).toBeDefined();
      expect(moduleRef.get(FirebaseDatabaseService)).toBeDefined();
      expect(moduleRef.get(FirebaseFirestoreService)).toBeDefined();
      expect(moduleRef.get(FirebaseMessagingService)).toBeDefined();
      expect(moduleRef.get(FirebaseRemoteConfigService)).toBeDefined();
      expect(moduleRef.get(FirebaseStorageService)).toBeDefined();
    });
  });
});
