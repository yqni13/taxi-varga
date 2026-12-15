import { DrivingServiceBase } from './../../shared/interfaces/driving-overview.interface';
import { Component, inject, OnInit, computed, signal, AfterViewChecked } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { BaseRoute } from "../../api/routes/base.route.enum";
import { ServiceRoute } from "../../api/routes/service.route.enum";
import { default as homeLang } from "../../../../public/assets/i18n/home-en.json";
import { AssetsPreloadService } from "../../shared/services/assets-preload.service";
import { NavigationService } from "../../shared/services/navigation.service";
import { ThemeHandlerService } from '../../shared/services/theme-handler.service';

@Component({
    selector: 'tava-home',
    imports: [
        CommonModule,
        TranslateModule
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, AfterViewChecked {

    private readonly router = inject(Router);
    private readonly navigation = inject(NavigationService);
    private readonly assetPreload = inject(AssetsPreloadService);
    protected readonly theme = inject(ThemeHandlerService);

    protected authors: Record<string, string> = {};
    protected subCollection: string[] = Object.values(homeLang['home']['sub']);
    protected serviceCollection: DrivingServiceBase[] = [];
    protected serviceCollLength = Object.values(homeLang['home']['services']['content']).length;

    private _isNavigatingToAuthor = false;

    protected readonly isPreloading = signal(true);
    protected readonly homeImgCollection = signal<string[]>(this.mapHomeImgData());
    protected readonly serviceImgCollection = signal<string[]>(this.mapServiceImgData());
    protected readonly activeBg = computed<Record<string, string>>(() => this.computeActiveBg());

    ngOnInit() {
        this.mapAuthorData();
        this.mapServiceData();
    }

    ngAfterViewChecked() {
        const images = [
            this.homeImgCollection()[2],
            this.homeImgCollection()[3],
            ...this.serviceImgCollection()
        ];
        this.assetPreload.preloadAssets({images: images}).finally(() => {
            this.isPreloading.set(false);
        });
    }

    get isNavigatingToAuthor(): boolean {
        return this._isNavigatingToAuthor;
    }

    set isNavigatingToAuthor(val: boolean) {
        this._isNavigatingToAuthor = val;
    }

    private computeActiveBg(): Record<string, string> {
        if (this.theme.isDarkMode()) {
            return {
                main: this.homeImgCollection()[0],
                sub: this.homeImgCollection()[2]
            };
        }

        return {
            main: this.homeImgCollection()[1],
            sub: this.homeImgCollection()[3]
        };
    }

    private mapAuthorData() {
        this.authors = {
            serviceAirport: 'https://pixabay.com/de/users/pexels-2286921/',
            serviceDestination: '',
            serviceGolf: 'https://pixabay.com/de/users/zhaofugang1234-5835675/',
            serviceFlatrate: 'https://pixabay.com/de/users/geralt-9301/',
            serviceQuick: 'https://pixabay.com/de/photos/taxi-taxis-flughafen-transport-7855475/'
        };
    }

    private mapServiceImgData(): string[] {
        return [
            '/assets/service/service-airport.webp',
            '/assets/service/service-destination.webp',
            '/assets/service/service-golf.webp',
            '/assets/service/service-flatrate.webp',
            '/assets/service/service-quick.webp',
        ];
    }

    private mapHomeImgData(): string[] {
        return [
            '/assets/home/home-main-dark.webp',
            '/assets/home/home-main-light.webp',
            '/assets/home/home-sub-dark.webp',
            '/assets/home/home-sub-light.webp',
        ];
    }

    private mapServiceData() {
        let newEntry: DrivingServiceBase = {title: '', subtitle: '', text: '', imgPath: '', service: ServiceRoute.QUICK, authorPath: ''};
        const services = Object.values(ServiceRoute);
        const authors = Object.values(this.authors);
        for(let i = 0; i < this.serviceCollLength; i++) {
            newEntry = {
                title: `home.services.content.entry${i}.title`,
                subtitle: `home.services.content.entry${i}.subtitle`,
                text: `home.services.content.entry${i}.text`,
                imgPath: this.serviceImgCollection()[i],
                service: services[i],
                authorPath: authors[i]
            }
            this.serviceCollection.push(newEntry);
        }
    }

    navigateToService(service?: ServiceRoute) {
        if(!service) {
            this.router.navigate([`/${BaseRoute.SERVICE}`]);
        } else if(!this.isNavigatingToAuthor) {
            this.router.navigate([`/${BaseRoute.SERVICE}/${service}`]);
        } else {
            this.isNavigatingToAuthor = false;
        }
    }

    overridePreviousUrl() {
        this.navigation.setPreviousUrl(`/${BaseRoute.HOME}`);
    }
}