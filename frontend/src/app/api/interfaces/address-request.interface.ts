import { ServiceRoute } from "../routes/service.route.enum"

export interface AddressAutocompleteRequest {
    address: string,
    language: string,
    serviceRoute: ServiceRoute
    sessionToken: string
}

export interface AddressDetailsRequest {
    placeId: string,
    language: string,
    sessionToken: string
}

export interface AddressGelocationRequest {
    latitude: string,
    longitude: string,
    language: string
}