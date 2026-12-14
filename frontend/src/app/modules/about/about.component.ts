/* eslint-disable @angular-eslint/prefer-on-push-component-change-detection */
import { Component, OnInit, ChangeDetectionStrategy, inject } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { CommonModule } from "@angular/common";
import { CarouselComponent } from "../../common/components/carousel/carousel.component";
import { AssetsPreloadService } from "../../shared/services/assets-preload.service";
import { ThemeHandlerService } from "../../shared/services/theme-handler.service";

@Component({
    selector: 'tava-about',
    imports: [
        CarouselComponent,
        CommonModule,
        TranslateModule,
    ],
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class AboutComponent implements OnInit {

    protected readonly theme = inject(ThemeHandlerService);
    private readonly assetsPreloadService = inject(AssetsPreloadService);

    protected images: string[] = [];
    protected isPreloading = true;

    ngOnInit() {
        this.images = [
            'assets/foto4.jpg',
            'assets/foto3.jpg',
            'assets/foto11.jpg',
            'assets/foto8.jpg',
            'assets/foto5.jpg',
            'assets/foto1.jpg',
            'assets/foto7.jpg',
            'assets/foto12.jpg',
            'assets/foto14.jpg'
        ];
        this.assetsPreloadService.preloadAssets({images: this.images}).finally(() => {
            this.isPreloading = false;
        });
    }
}