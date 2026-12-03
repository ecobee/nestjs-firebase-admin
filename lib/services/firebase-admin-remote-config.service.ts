import { Injectable } from '@nestjs/common';
import { App } from 'firebase-admin/app';
import {
  getRemoteConfig,
  ListVersionsOptions,
  ListVersionsResult,
  RemoteConfigTemplate,
} from 'firebase-admin/remote-config';

@Injectable()
export class FirebaseRemoteConfigService {
  constructor(public readonly app: App) {}

  get remoteConfig() {
    if (!this.app) {
      throw new Error('Firebase instance is undefined.');
    }
    return getRemoteConfig(this.app);
  }

  getTemplate(): Promise<RemoteConfigTemplate> {
    return this.remoteConfig.getTemplate();
  }

  getTemplateAtVersion(versionNumber: number | string): Promise<RemoteConfigTemplate> {
    return this.remoteConfig.getTemplateAtVersion(versionNumber);
  }

  validateTemplate(template: RemoteConfigTemplate): Promise<RemoteConfigTemplate> {
    return this.remoteConfig.validateTemplate(template);
  }

  publishTemplate(template: RemoteConfigTemplate, options?: { force: boolean }): Promise<RemoteConfigTemplate> {
    return this.remoteConfig.publishTemplate(template, options);
  }

  createTemplateFromJSON(json: string): RemoteConfigTemplate {
    return this.remoteConfig.createTemplateFromJSON(json);
  }

  rollback(versionNumber: string | number): Promise<RemoteConfigTemplate> {
    return this.remoteConfig.rollback(versionNumber);
  }

  listVersions(options?: ListVersionsOptions): Promise<ListVersionsResult> {
    return this.remoteConfig.listVersions(options);
  }
}
