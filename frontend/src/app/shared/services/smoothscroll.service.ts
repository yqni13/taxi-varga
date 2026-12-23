import { inject, Injectable, NgZone } from "@angular/core";
import Lenis from 'lenis';
import { SmoothScrollParams } from "../interfaces/smoothscroll.interface";

@Injectable({
    providedIn: 'root'
})
export class SmoothScrollService {

    private readonly zone = inject(NgZone);

    private globalInstance?: Lenis;
    private lockCount = 0; // In case of multiple scrollable containers simultaneously being active.

    /**
     * @description Global instance for document (body) - call only ONCE.
     */
    initGlobalInstance(params: SmoothScrollParams) {
        if (this.globalInstance) {
            return;
        }

        this.zone.runOutsideAngular(() => {
            this.globalInstance = new Lenis({
                autoRaf: params.autoRaf,
                lerp: params.lerp
            });
        });

        if (this.lockCount > 0) {
            this.globalInstance!.stop();
        }
    }

    /**
     * @description Lock background (body) and disable scroll (effect) within.
     */
    lockGlobal() {
        this.lockCount++;
        this.globalInstance?.stop();
    }

    /**
     * @description Unlock background (body) and enable scroll (effect) again.
     */
    unlockGlobal() {
        this.lockCount = Math.max(0, this.lockCount - 1);
        if (this.lockCount === 0) {
            this.globalInstance?.start();
        }
    }

    destroyGlobal() {
        this.globalInstance?.destroy();
        this.globalInstance = undefined;
        this.lockCount = 0;
    }

    navigateGlobal(target: number | string) {
        if (typeof target === 'string') {
            const el = document.getElementById(target);
            if (!el) {
                return;
            }
            this.globalInstance?.scrollTo(el, {duration: 1.5, lerp: 0.1});
        } else {
            this.globalInstance?.scrollTo(target, { duration: 1.5, lerp: 0.1, immediate: true, force: true });
        }
    }

    /**
     * @returns New instance for scrollable container (caller destroys returned obj themself).
     */
    createScopedInstance(params: SmoothScrollParams): Lenis {
        return this.zone.runOutsideAngular(() => new Lenis({
            autoRaf: params.autoRaf,
            lerp: params.lerp,
            content: params.content,
            wrapper: params.wrapper
        }));
    }
}