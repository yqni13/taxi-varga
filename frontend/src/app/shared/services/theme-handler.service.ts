import { Injectable, computed, signal } from "@angular/core";
import { ThemeOption } from "../enums/theme-options.enum";

@Injectable({
    providedIn: 'root',
})
export class ThemeHandlerService {

    private isLocalStorageAvailable = typeof localStorage !== 'undefined';
    private alias = 'taxi-varga.at-theme';

    private readonly theme = signal<ThemeOption>(ThemeOption.DARK);
    readonly activeTheme = computed(() => this.theme());
    readonly isDarkMode = computed(() => this.theme() === ThemeOption.DARK);
    readonly themeClass = computed(() => this.theme() === ThemeOption.DARK ? 'bg-pattern-dark' : 'bg-pattern-light');
    
    initTheme() {
        const theme: ThemeOption = this.checkThemeSettings();
        this.setThemeSettings(theme ? theme : ThemeOption.DARK);
    }

    switchTheme() {
        const next = this.activeTheme() === ThemeOption.DARK
            ? ThemeOption.LIGHT
            : ThemeOption.DARK;

        this.setThemeSettings(next);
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
        if(this.isLocalStorageAvailable) {
            if(theme) {
                localStorage.setItem(this.alias, theme);
                document.body.setAttribute("data-theme", theme);
                this.theme.set(theme);
                return;
            }
        }
        
        this.theme.set(ThemeOption.DARK);
        document.body.setAttribute("data-theme", 'darkMode');
    }
}