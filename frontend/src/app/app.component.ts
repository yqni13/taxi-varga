/* eslint-disable @angular-eslint/prefer-on-push-component-change-detection */
import { Component, ElementRef, OnInit, ChangeDetectionStrategy, inject, OnDestroy } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NavigationComponent } from './common/components/navigation/navigation.component';
import { FooterComponent } from './common/components/footer/footer.component';
import { ModalComponent } from './common/components/modal/modal.component';
import { ModalService } from './shared/services/modal.service';
import { ServiceRoute } from './api/routes/service.route.enum';
import { TokenService } from './shared/services/token.service';
import { NavigationService } from './shared/services/navigation.service';
import { SmoothScrollService } from './shared/services/smoothscroll.service';
import { SmoothScrollParams } from './shared/interfaces/smoothscroll.interface';

@Component({
	selector: 'app-root',
	imports: [
		NavigationComponent,
		FooterComponent,
		RouterOutlet,
		ModalComponent
	],
	templateUrl: './app.component.html',
	styleUrl: './app.component.scss',
	changeDetection: ChangeDetectionStrategy.Eager,
})
export class AppComponent implements OnInit, OnDestroy {

	private readonly router = inject(Router);
	private readonly elRef = inject(ElementRef);
	private readonly tokenService = inject(TokenService);
	private readonly navigation = inject(NavigationService);
	private readonly smoothScroll = inject(SmoothScrollService);
	protected readonly modal = inject(ModalService);

	// TODO(yqni13): check all components for correct changeDetection

	protected title = 'taxi-varga';

	private scrollAnchor!: HTMLElement;
	private readonly smoothScrollParams: SmoothScrollParams = { autoRaf: true, lerp: 0.1 };

	ngOnInit() {
		this.smoothScroll.initGlobalInstance(this.smoothScrollParams);
		this.router.events.subscribe(event => {
			if(event instanceof NavigationEnd) {
				this.navigation.scrollToTop(this.scrollAnchor, document);

				// Destroy session (token) leaving a service mask.
				const servicePaths = Object.values(ServiceRoute) as string[];
				const currentPath = event.url.startsWith('/') ? event.url.replace('/', '') : event.url;
				if(!servicePaths.includes(currentPath)) {
					this.tokenService.removeToken();
				}
			}
		});
		this.scrollAnchor = this.elRef.nativeElement.querySelector(".tava-scroll-anchor");
	}

	ngOnDestroy() {
		this.smoothScroll.destroyGlobal();
	}
}
