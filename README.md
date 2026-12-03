# Nestjs adaptor module for Firebase Admin

## Description

Firebase Admin Module for [Nest.js Framework](https://nestjs.com/)

Unlike the original module, this module uses `npm` in place of `yarn`.

## Requirements

Requires Node.js >=22.23.4 (tested on Node 22 & 24).

## Installation

```bash
$ npm i @ecobee/nestjs-firebase-admin
```

### Import module

```typescript
import { Module } from '@nestjs/common';
import { FirebaseAdminModule } from '@ecobee/nestjs-firebase-admin';
import { applicationDefault } from 'firebase-admin/app';

@Module({
  imports: [
    FirebaseAdminModule.forRootAsync({
      useFactory: () => ({
        credential: applicationDefault(),
      }),
    }),
  ],
})
export class AppModule {}
```

## Usage

### Inject Authentication Service

```typescript
import { Injectable } from '@nestjs/common';
import { FirebaseAuthenticationService } from '@ecobee/nestjs-firebase-admin';

@Injectable()
export class AppService {
  constructor(private firebaseAuth: FirebaseAuthenticationService) {}

  getUsers() {
    return this.firebaseAuth.listUsers();
  }
}
```

## Compatibility Table

| firebase-admin | NestJS Library |
| -------------- | -------------- |
| `9.xx`         | `main`         |
| `8.xx`         | `1.xx`         |

## Pull requests

When making a pull request for the library ensure the built `/dist` folder is included by running `npm run build`

## Change Log

### 3.01

Initial ecobee release

### 3.02

Upgrade firebase-admin to 13.2.0

### 4.0.0

- Upgrade `firebase-admin` to `^14.5.1` and migrate internal services to modular `firebase-admin/*` imports
- Require Node.js `>=22.23.4`
- Move `@nestjs/common` and `@nestjs/core` to `peerDependencies` only (expanded to support NestJS 8–11)
- Upgrade `@google-cloud/storage` to `^8.1.0` and modernize dev tooling (TypeScript 5.9, Jest 30, Husky 9)

## Publishing to NPM

To publish to npm, you will need to set the `NPM_TOKEN` env var. This value can be found in your npm config (likely either `~/.config/npm/npmrc` or `~/.npmrc`)

## License

### Original MIT License

MIT © [Aginix Technologies Co., Ltd.](https://github.com/Aginix/nestjs-firebase-admin)

### Custom License for Modifications

The modifications to this code are proprietary and restricted to ecobee. Unauthorized distribution, copying, or modification of these modifications is prohibited.

Pull Requests are welcome.

The original code is licensed under the MIT License, which can be found in the [LICENSE](./LICENCE) file.
