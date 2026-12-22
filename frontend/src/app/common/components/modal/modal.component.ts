import { Component, inject, input } from "@angular/core";
import { ModalService } from "../../../shared/services/modal.service";
import { CommonModule } from "@angular/common";
import { ModalNotification } from "../../../shared/interfaces/modal.interface";
import { TranslateModule } from "@ngx-translate/core";

@Component({
    selector: 'tava-modal',
    imports: [
        CommonModule,
        TranslateModule
    ],
    templateUrl: './modal.component.html',
    styleUrl: './modal.component.scss',
    host: {
        '(window:keydown.escape)': 'closeOnEscape()'
    }
})
export class ModalComponent {

    readonly modal = inject(ModalService);

    readonly notification = input.required<ModalNotification>();

    closeOnEscape() {
        if(this.modal.isActive() && !this.notification().autoClose) {
            this.modal.close(this.notification());
        }
    }
}