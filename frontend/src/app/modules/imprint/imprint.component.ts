/* eslint-disable @angular-eslint/prefer-on-push-component-change-detection */
import { Component, inject, OnInit, ChangeDetectionStrategy } from "@angular/core";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { CommonModule } from "@angular/common";
import { BaseRoute } from "../../api/routes/base.route.enum";
import { AssetsPreloadService } from "../../shared/services/assets-preload.service";
import { ThemeHandlerService } from "../../shared/services/theme-handler.service";
import { default as metaData } from "../../../../package.json";

@Component({
    selector: 'tava-imprint',
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule
    ],
    templateUrl: './imprint.component.html',
    styleUrl: './imprint.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class ImprintComponent implements OnInit {

    protected readonly theme = inject(ThemeHandlerService);
    private readonly preload = inject(AssetsPreloadService);

    protected images: string[] = [];
    protected isPreloading = true;
    protected devData = {
        project: 'taxi-varga',
        version: metaData.version,
        github: 'https://github.com/yqni13/taxi-varga/tree/production',
        portfolio: 'https://yqni13.com',
        contact: BaseRoute.SUPPORT
    };
    protected ownerData = {
        name: 'Ing. Laszlo Varga',
        address: 'Anton Bruckner-Gasse 11\n2544 Leobersdorf, Österreich',
        uid: 'ATU60067019',
        email: 'laszlovarga@gmx.at',
        phone: '+436644465466',
    };

    ngOnInit() {
        this.images = ['assets/docs/icons/yqni13-small.png'];
        this.preload.preloadAssets({images: this.images}).finally(() => {
            this.isPreloading = false;
        });
    }
}