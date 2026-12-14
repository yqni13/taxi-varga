/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @angular-eslint/prefer-on-push-component-change-detection */
import { Component, OnInit, ChangeDetectionStrategy, inject } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { NavigationService } from "../../../shared/services/navigation.service";
import { NavigationEnd, Router, RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { filter } from "rxjs";
import { CustomRoute } from "../../../shared/interfaces/custom-route.interface";
import { DeviceService } from "../../../shared/services/device.service";

@Component({
    selector: 'tava-navigation',
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule
    ],
    templateUrl: './navigation.component.html',
    styleUrl: './navigation.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class NavigationComponent implements OnInit {

    private readonly router = inject(Router);
    private readonly navigation = inject(NavigationService);
    protected readonly device = inject(DeviceService);

    protected routes: CustomRoute[] = [];
    protected preloadImages: string[] = [];

    ngOnInit() {
        this.router.events.pipe(
            filter(evt => evt instanceof NavigationEnd))
            .subscribe((event: any) => {
                this.navigation.setPreviousUrl(this.navigation.getCurrentUrl());
                this.navigation.setCurrentUrl(event.url);
            }
        );

        this.routes = this.navigation.getNavigationRoutes();
    }
}