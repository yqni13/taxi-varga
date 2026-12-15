/* eslint-disable @typescript-eslint/no-explicit-any */
import { TranslateLoader } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { inject } from '@angular/core';

export class CustomTranslateLoader implements TranslateLoader {

    private readonly http = inject(HttpClient);

    private readonly prefix = './assets/i18n/';

    public getTranslation(language: string): Observable<any> {
        // list of files each language to load
        const paths = [
            `${this.prefix}${language}.json`,
            `${this.prefix}imprint-${language}.json`,
            `${this.prefix}privacy-${language}.json`,
            `${this.prefix}samples-${language}.json`,
            `${this.prefix}home-${language}.json`,
            `${this.prefix}validation-${language}.json`,
        ];

        return forkJoin(
            paths.map(path =>
                this.http.get<Record<string, any>>(path).pipe(
                    catchError(() => of({}))
                )
            )
        ).pipe(
            map(response => Object.assign({}, ...response))
        );
    }
}