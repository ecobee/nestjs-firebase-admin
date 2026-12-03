import { App } from 'firebase-admin/app';
import { BatchResponse, Message, MessagingTopicManagementResponse, MulticastMessage, Notification } from 'firebase-admin/messaging';
export interface MessagingPayload {
    data?: {
        [key: string]: string;
    };
    notification?: Notification;
}
export interface MessagingOptions {
    priority?: string;
    contentAvailable?: boolean;
}
export declare class FirebaseMessagingService {
    readonly app: App;
    constructor(app: App);
    get messaging(): import("firebase-admin/messaging").Messaging;
    send(message: Message, dryRun?: boolean): Promise<string>;
    sendAll(messages: Message[], dryRun?: boolean): Promise<BatchResponse>;
    sendMulticast(message: MulticastMessage, dryRun?: boolean): Promise<BatchResponse>;
    sendToDevice(registrationToken: string | string[], payload: MessagingPayload, options?: MessagingOptions): Promise<BatchResponse>;
    sendToDeviceGroup(notificationKey: string, payload: MessagingPayload, options?: MessagingOptions): Promise<string>;
    sendToTopic(topic: string, payload: MessagingPayload, options?: MessagingOptions): Promise<string>;
    sendToCondition(condition: string, payload: MessagingPayload, options?: MessagingOptions): Promise<string>;
    subscribeToTopic(registrationTokens: string | string[], topic: string): Promise<MessagingTopicManagementResponse>;
    unsubscribeFromTopic(registrationTokens: string | string[], topic: string): Promise<MessagingTopicManagementResponse>;
}
