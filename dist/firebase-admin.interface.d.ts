import { AppOptions } from 'firebase-admin/app';
import type { ModuleMetadata } from '@nestjs/common';
export interface FirebaseAdminModuleOptions extends AppOptions {
}
export interface FirebaseAdminModuleAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
    name?: string;
    useFactory?: (...args: any[]) => Promise<FirebaseAdminModuleOptions> | FirebaseAdminModuleOptions;
    inject?: any[];
}
