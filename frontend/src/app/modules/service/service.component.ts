/* eslint-disable @angular-eslint/prefer-on-push-component-change-detection */
import { ServiceRoute } from '../../api/routes/service.route.enum';
import { CommonModule } from "@angular/common";
import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { RouterModule } from "@angular/router";
import { NavigationService } from '../../shared/services/navigation.service';
import { BaseRoute } from '../../api/routes/base.route.enum';
import { ThemeHandlerService } from '../../shared/services/theme-handler.service';

@Component({
    selector: 'tava-service',
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule
    ],
    templateUrl: './service.component.html',
    styleUrl: './service.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class ServiceComponent {

    protected readonly theme = inject(ThemeHandlerService);
    private readonly navigation = inject(NavigationService);

    protected authorAirportImg = 'https://pixabay.com/de/users/pexels-2286921/';
    protected authorFlatrateImg = 'https://pixabay.com/de/users/geralt-9301/';
    protected authorGolfImg = 'https://pixabay.com/de/users/zhaofugang1234-5835675/';
    protected authorQuickImg = 'https://pixabay.com/de/photos/der-verkehr-thailand-stadt-stra%C3%9Fe-7025825/';
    protected ServiceRouteEnum = ServiceRoute;

    overridePreviousUrl() {
        this.navigation.setPreviousUrl(`/${BaseRoute.SERVICE}`);
    }
}
