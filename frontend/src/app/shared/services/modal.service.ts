import { computed, inject, Injectable, signal } from "@angular/core";
import { ModalNotification } from "../interfaces/modal.interface";
import { CustomTranslateService } from "./custom-translate.service";
import { SmoothScrollService } from "./smoothscroll.service";

@Injectable({
    providedIn: 'root'
})
export class ModalService {

    private readonly smoothScroll = inject(SmoothScrollService);
    private readonly customTranslate = inject(CustomTranslateService);

    private readonly notifications = signal<ModalNotification[]>([]);
    private readonly hasMockNotification = signal(false);
    readonly activeNotifications = computed(() => this.notifications());
    readonly isActive = computed(() => this.notifications().length > 0 || this.hasMockNotification());

    notify(notification: ModalNotification) {
        if(notification.autoClose && !notification.displayTime) {
            notification.displayTime = 3000;
        }

        notification.title = this.customTranslate.apply(notification.title);
        notification.text = notification.text ? this.customTranslate.apply(notification.text) : notification.text;

        const notificationExists = this.notifications().find((entry) => 
            entry.title === notification.title && entry?.text === notification?.text);

        // Add only notifications that doesn't actively exist.
        if(!notificationExists) {
            if(notification.autoClose) {
                notification.displayHandler = setTimeout(() => {
                    this.close(notification);
                }, notification.displayTime ?? 3000);
            }

            // Stop background scrolling by locking global scroll instance.
            this.smoothScroll.lockGlobal();
            this.notifications.update(current => [...current, notification]);
        }
    }

    close(notification: ModalNotification) {
        if (!this.notifications().includes(notification)) {
            return;
        }

        if (notification.displayHandler) {
            clearTimeout(Number(notification.displayHandler));
            notification.displayHandler = undefined;
        }

        this.notifications.update(current => current.filter(entry => entry !== notification));
        this.smoothScroll.unlockGlobal();
    }
}