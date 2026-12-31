/* eslint-disable @typescript-eslint/no-explicit-any */
import { inject, Injectable } from "@angular/core";
import { ModalService } from "../../shared/services/modal.service";
import { HttpObservationService } from "../../shared/services/http-observation.service";
import { HttpResponse } from "@angular/common/http";
import { ModalOption } from "../../shared/enums/modal-options.enum";
import { SupportRoute } from "../../api/routes/support.route.enum";

@Injectable({
    providedIn: 'root'
})
export class SupportHttpInterceptor {

    private readonly modal = inject(ModalService);
    private readonly httpObservationService = inject(HttpObservationService);

    async handleSupportResponse(httpBody: HttpResponse<any>) {
        if(httpBody.url?.includes(`/${SupportRoute.FEEDBACKRATING}/name`)) {
            this.httpObservationService.setRatingStatus(true);
        } else if (httpBody.url?.includes(`/${SupportRoute.FEEDBACK}/create`)) {
            this.httpObservationService.setFeedbackStatus(true);
            const path = 'validation.frontend.interceptor.support-feedback-confirm';
            this.modal.notify({
                title: path,
                autoClose: true,
                type: ModalOption.SUCCESS,
                displayTime: 1500
            });
        } else if(httpBody.url?.includes(`/${SupportRoute.TICKETS}/create`)) {
            this.httpObservationService.setSupportStatus(true);
            this.modal.notify({
                title: 'validation.frontend.support.title',
                text: 'validation.frontend.support.text',
                autoClose: false,
                type: ModalOption.SUCCESS,
            });
        }
    }

    async handleSupportError(response: any) {
        if(response.url.includes(`/${SupportRoute.FEEDBACKRATING}/name`)) {
            this.httpObservationService.setRatingStatus(false);
        } else if(response.url.includes(`/${SupportRoute.FEEDBACK}/create`)) {
            this.httpObservationService.setFeedbackStatus(false);
        } else if(response.url.includes(`/${SupportRoute.TICKETS}/create`)) {
            this.httpObservationService.setSupportStatus(false);
        }
    }
}