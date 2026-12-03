// Types for the platform files useNotifications.native.ts and useNotifications.web.ts.
import * as Notifications from 'expo-notifications';

declare const useNotifications: (
    notificationReceivedListener?: (notification: Notifications.Notification) => void
) => void;

export default useNotifications;
