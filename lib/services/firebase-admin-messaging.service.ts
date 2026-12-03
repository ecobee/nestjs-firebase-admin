import { Injectable } from '@nestjs/common';
import { App } from 'firebase-admin/app';
import {
  AndroidConfig,
  ApnsConfig,
  BatchResponse,
  getMessaging,
  Message,
  MessagingTopicManagementResponse,
  MulticastMessage,
  Notification,
} from 'firebase-admin/messaging';

export interface MessagingPayload {
  data?: { [key: string]: string };
  notification?: Notification;
}

export interface MessagingOptions {
  priority?: string;
  contentAvailable?: boolean;
}

function convertOptionsToAndroid(options?: MessagingOptions): AndroidConfig {
  switch (options?.priority) {
    case 'high':
      return { priority: 'high' };
    case 'normal':
      return { priority: 'normal' };
    default:
      return undefined;
  }
}

function convertOptionsToApns(options?: MessagingOptions): ApnsConfig {
  if (!options?.contentAvailable) return undefined;

  return {
    payload: {
      aps: {
        'content-available': 1,
      },
    },
  };
}

@Injectable()
export class FirebaseMessagingService {
  constructor(public readonly app: App) {}

  get messaging() {
    if (!this.app) {
      throw new Error('Firebase instance is undefined.');
    }
    return getMessaging(this.app);
  }

  send(message: Message, dryRun?: boolean): Promise<string> {
    return this.messaging.send(message, dryRun);
  }
  sendAll(messages: Message[], dryRun?: boolean): Promise<BatchResponse> {
    return this.messaging.sendEach(messages, dryRun);
  }
  sendMulticast(message: MulticastMessage, dryRun?: boolean): Promise<BatchResponse> {
    return this.messaging.sendEachForMulticast(message, dryRun);
  }

  sendToDevice(
    registrationToken: string | string[],
    payload: MessagingPayload,
    options?: MessagingOptions,
  ): Promise<BatchResponse> {
    const tokens = typeof registrationToken === 'string' ? [registrationToken] : [...registrationToken];

    const message: MulticastMessage = {
      tokens,
      notification: payload.notification,
      android: convertOptionsToAndroid(options),
      apns: convertOptionsToApns(options),
    };

    return this.messaging.sendEachForMulticast(message);
  }
  sendToDeviceGroup(notificationKey: string, payload: MessagingPayload, options?: MessagingOptions): Promise<string> {
    const message: Message = {
      token: notificationKey,
      notification: payload.notification,
      android: convertOptionsToAndroid(options),
      apns: convertOptionsToApns(options),
    };

    return this.messaging.send(message);
  }
  sendToTopic(topic: string, payload: MessagingPayload, options?: MessagingOptions): Promise<string> {
    const message: Message = {
      topic,
      notification: payload.notification,
      data: payload.data,
      android: convertOptionsToAndroid(options),
      apns: convertOptionsToApns(options),
    };

    return this.messaging.send(message);
  }
  sendToCondition(condition: string, payload: MessagingPayload, options?: MessagingOptions): Promise<string> {
    const message: Message = {
      condition,
      notification: payload.notification,
      data: payload.data,
      android: convertOptionsToAndroid(options),
      apns: convertOptionsToApns(options),
    };

    return this.messaging.send(message);
  }

  subscribeToTopic(registrationTokens: string | string[], topic: string): Promise<MessagingTopicManagementResponse> {
    return this.messaging.subscribeToTopic(registrationTokens, topic);
  }
  unsubscribeFromTopic(
    registrationTokens: string | string[],
    topic: string,
  ): Promise<MessagingTopicManagementResponse> {
    return this.messaging.unsubscribeFromTopic(registrationTokens, topic);
  }
}
