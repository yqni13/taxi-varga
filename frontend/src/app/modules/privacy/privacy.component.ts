/* eslint-disable @angular-eslint/prefer-on-push-component-change-detection */
import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import * as content from "../../../../public/assets/i18n/privacy-en.json";
import { ThemeHandlerService } from "../../shared/services/theme-handler.service";
import { SmoothScrollService } from "../../shared/services/smoothscroll.service";

@Component({
    selector: 'app-privacy',
    imports: [
        CommonModule,
        TranslateModule
    ],
    templateUrl: './privacy.component.html',
    styleUrl: './privacy.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class PrivacyComponent {

    protected readonly theme = inject(ThemeHandlerService);
    protected readonly smoothScroll = inject(SmoothScrollService);

    protected privacyData: string[] = this.configContentLoop();

    private configContentLoop() {
        const usedNumberOfElements = Object.keys(content['z-content-privacy']['headers']);
        return usedNumberOfElements.filter(item => item !== 'complaint');
    }
}