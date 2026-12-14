/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @angular-eslint/prefer-on-push-component-change-detection */
import { CommonModule } from "@angular/common";
import { AfterViewInit, Component, ElementRef, OnInit, ChangeDetectionStrategy, inject, viewChild, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { NavigationService } from "../../../shared/services/navigation.service";
import { LanguageOption } from "../../../shared/enums/language-options.enum";
import { ThemeHandlerService } from "../../../shared/services/theme-handler.service";
import { ThemeOption } from "../../../shared/enums/theme-options.enum";
import { LanguageHandlerService } from "../../../shared/services/language-handler.service";
import { CustomRoute } from "../../../shared/interfaces/custom-route.interface";

@Component({
    selector: 'tava-footer',
    imports: [
        CommonModule,
        RouterModule,
        TranslateModule
    ],
    templateUrl: './footer.component.html',
    styleUrl: './footer.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    host: {
        '(window:click)': 'clickOutside($event)'
    }
})
export class FooterComponent implements OnInit, AfterViewInit {

    private readonly navigation = inject(NavigationService);
    protected readonly theme = inject(ThemeHandlerService);
    protected readonly language = inject(LanguageHandlerService);

    private readonly themeMode = viewChild<ElementRef>('themeMode');
    private readonly themeIcon = viewChild<ElementRef>('themeIcon');

    protected showLangOpt = signal(false);

    protected themes = ThemeOption;
    protected LangOptEnum = LanguageOption;
    protected creatorURL = 'https://yqni13.com';
    protected routes: CustomRoute[] = [];
    protected currentYear = new Date().getFullYear().toString();

    ngOnInit() {
        this.routes = this.navigation.getFootertRoutes();
    }

    ngAfterViewInit() {
        // Prevent overwriting theme and icon in class properties with both values.
        this.applyThemeClass();
    }

    private applyThemeClass() {
        if(this.themeMode) {
            this.themeMode()?.nativeElement.classList.remove(ThemeOption.DARK, ThemeOption.LIGHT);
            this.themeMode()?.nativeElement.classList.add(this.theme.activeTheme());
        } 
        if(this.themeIcon) {
            this.themeIcon()?.nativeElement.classList.remove('icon-lightMode', 'icon-darkMode');
            this.themeIcon()?.nativeElement.classList.add(`icon-${this.theme.activeTheme()}`);
        }
    }

    protected openLanguageWindow() {
        this.showLangOpt.set(true);
    }

    protected setLanguage(language: LanguageOption) {
        this.language.setLanguage(language);
        this.showLangOpt.set(false);
    }

    clickOutside($event: any) {
        if(!$event.target.className.includes('tava-language-element')) {
            this.showLangOpt.set(false);
        }
    }
}