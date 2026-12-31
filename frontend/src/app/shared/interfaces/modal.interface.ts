import { ModalOption } from "../enums/modal-options.enum";

export interface ModalNotification {
    title: string,
    text?: string,
    phone?: string,
    mail?: string,
    autoClose?: boolean,
    type: ModalOption,
    displayTime?: number,
    displayHandler?: unknown,
}