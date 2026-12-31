import { Injectable, computed, inject, signal } from "@angular/core";
import { LanguageOption } from "../enums/language-options.enum";
import { TranslateService } from "@ngx-translate/core";
import { firstValueFrom, take } from "rxjs";

@Injectable({
    providedIn: 'root'
})

export class LanguageHandlerService {

    private readonly translate = inject(TranslateService);

    private readonly isLocalStorageAvailable = typeof localStorage !== 'undefined';
    private readonly isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
    private readonly alias = 'taxi-varga.at-language';

    private language = signal<LanguageOption>(LanguageOption.DE);
    readonly activeLanguage = computed(() => this.language());

    async initLanguage(): Promise<void> {
        const lang: LanguageOption = this.checkLanguage();
        await this.setLanguage(lang);
    }

    checkLanguage(): LanguageOption {
        if(this.isLocalStorageAvailable) {
            const language = localStorage.getItem(this.alias);

            if(!language) {
                return LanguageOption.DE;
            }

            switch(String(language)) {
                case('en'):
                    return LanguageOption.EN;
                case('de'):
                default:
                    return LanguageOption.DE;
            }
        }
        
        return LanguageOption.DE;
    }

    async setLanguage(language: LanguageOption) {
        const resolved = language ?? LanguageOption.DE;

        if (this.isBrowser && this.isLocalStorageAvailable) {
            localStorage.setItem(this.alias, resolved);
            document.querySelector('html')?.setAttribute('lang', resolved);
        }

        this.language.set(resolved);
        await firstValueFrom(this.translate.use(resolved).pipe(take(1)));
    }
}