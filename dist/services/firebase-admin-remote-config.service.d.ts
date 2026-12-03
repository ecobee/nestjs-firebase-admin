import { App } from 'firebase-admin/app';
import { ListVersionsOptions, ListVersionsResult, RemoteConfigTemplate } from 'firebase-admin/remote-config';
export declare class FirebaseRemoteConfigService {
    readonly app: App;
    constructor(app: App);
    get remoteConfig(): import("firebase-admin/remote-config").RemoteConfig;
    getTemplate(): Promise<RemoteConfigTemplate>;
    getTemplateAtVersion(versionNumber: number | string): Promise<RemoteConfigTemplate>;
    validateTemplate(template: RemoteConfigTemplate): Promise<RemoteConfigTemplate>;
    publishTemplate(template: RemoteConfigTemplate, options?: {
        force: boolean;
    }): Promise<RemoteConfigTemplate>;
    createTemplateFromJSON(json: string): RemoteConfigTemplate;
    rollback(versionNumber: string | number): Promise<RemoteConfigTemplate>;
    listVersions(options?: ListVersionsOptions): Promise<ListVersionsResult>;
}
