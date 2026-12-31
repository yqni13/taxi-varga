import { Component, inject, input } from "@angular/core";
import { ModalService } from "../../../shared/services/modal.service";
import { CommonModule } from "@angular/common";
import { ModalNotification } from "../../../shared/interfaces/modal.interface";
import { TranslateModule } from "@ngx-translate/core";
import { ModalOption } from "../../../shared/enums/modal-options.enum";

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

    readonly ModalOptionEnum = ModalOption;

    closeOnEscape() {
        const pos = this.modal.activeNotifications().length - 1;
        const currNotification = this.modal.activeNotifications()[pos];
        if(this.modal.isActive() && !currNotification.autoClose) {
            this.modal.close(currNotification);
        }
    }
}