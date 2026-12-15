import { Injectable, computed, signal } from "@angular/core";
import { ThemeOption } from "../enums/theme-options.enum";

@Injectable({
    providedIn: 'root',
})
export class ThemeHandlerService {

    private readonly isLocalStorageAvailable = typeof localStorage !== 'undefined';
    private readonly isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
    private alias = 'taxi-varga.at-theme';

    private readonly theme = signal<ThemeOption>(ThemeOption.DARK);
    readonly activeTheme = computed(() => this.theme());
    readonly isDarkMode = computed(() => this.theme() === ThemeOption.DARK);
    readonly themeClass = computed(() => this.theme() === ThemeOption.DARK ? 'bg-pattern-dark' : 'bg-pattern-light');
    
    initTheme() {
        const theme: ThemeOption = this.checkThemeSettings();
        this.setThemeSettings(theme ? theme : ThemeOption.DARK);
        this.loadHomeInitBg();
    }

    switchTheme() {
        const next = this.activeTheme() === ThemeOption.DARK
            ? ThemeOption.LIGHT
            : ThemeOption.DARK;

        this.setThemeSettings(next);
    }

    private applyTheme(theme: ThemeOption) {
        if (!this.isBrowser) {
            return;
        }

        document.body.setAttribute("data-theme", theme);
    }

    checkThemeSettings(): ThemeOption {
        if(this.isLocalStorageAvailable) {
            const theme = localStorage.getItem(this.alias);
            if(!theme) {
                return ThemeOption.DARK;
            }

            return String(theme) === 'lightMode' ? ThemeOption.LIGHT : ThemeOption.DARK;
        }

        return ThemeOption.DARK;
    }

    setThemeSettings(theme: ThemeOption) {
        const resolved = theme ?? ThemeOption.DARK;
        this.theme.set(resolved);
        this.applyTheme(resolved);

        if (this.isBrowser && this.isLocalStorageAvailable) {
            localStorage.setItem(this.alias, resolved);
        }
    }

    private loadHomeInitBg() {
        const img = new Image();
        img.src = this.isDarkMode()
            ? '/assets/home/home-main-dark.webp'
            : '/assets/home/home-main-light.webp';
    }
}