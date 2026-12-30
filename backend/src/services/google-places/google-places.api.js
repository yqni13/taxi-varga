require('dotenv').config();
const axios = require('axios');
const Utils = require('../../utils/common.utils');
const Secrets = require('../../utils/secrets.utils');
const { UnexpectedApiResponseException } = require('../../utils/exceptions/api.exception');
const { ServiceRoute } = require('../../utils/enums/service-route.enum');

class GooglePlacesAPI {

    _getAutocompleteRequestHeader() {
        return {
            'Content-Type': 'application/json',
            'X-Goog-FieldMask': 'suggestions.placePrediction',
            'X-Goog-Api-Key': Secrets.GOOGLE_API_KEY
        }
    }

    _getDetailsRequestHeader() {
        return {
            'Content-Type': 'application/json',
            'X-Goog-FieldMask': 'id,addressComponents,formattedAddress,postalAddress',
            'X-Goog-Api-Key': Secrets.GOOGLE_API_KEY
        }
    }

    _getAutocompleteRequestURL() {
        return 'https://places.googleapis.com/v1/places:autocomplete';
    }

    _getDetailsRequestURL() {
        return 'https://places.googleapis.com/v1/places/';
    }

    async requestPlaceDetails(params) {
        const id = params['placeId'];
        const lang = params['language'];
        const token = params['sessionToken'] ? params['sessionToken'] : null;

        const headers = this._getDetailsRequestHeader();
        let url = this._getDetailsRequestURL() + `${id}?languageCode=${lang}`;
        url += token ? `&sessionToken=${token}` : '';

        let result;
        await axios.get(url, { headers })
            .then(response => {
                result = response.data;
            })
            .catch(err => {
                const message = 'ERROR ON API REQUEST';
                const method = 'TAVA_GoogleApi_requestPlaceDetails';
                Utils.logError(message, method, err);
                throw new UnexpectedApiResponseException(err);
            })

        return result;
    }

    /**
     * @param {params}: address, language, sessionToken, serviceRoute
     * @returns top results for current address input
     */
    async requestPlaceAutocomplete(params) {
        const headers = this._getAutocompleteRequestHeader();
        const url = this._getAutocompleteRequestURL();

        const searchText = Utils.formatRequestStringNoPlus(params.address);
        const lang = params.language;
        const token = params.sessionToken;

        // Vienna as central search factor.
        const centerLatitude = 48.208775;
        const centerLongitude = 16.372540;

        let payload = {
            "sessionToken": token,
            "languageCode": lang,
            "locationBias": {
                "circle": {
                    "center": {
                        "latitude": centerLatitude,
                        "longitude": centerLongitude
                    },
                    "radius": 500.0
                }
            },
            "input": searchText
        };

        payload = this._transformAutocompletePayload(payload, params.serviceRoute);

        let result;
        await axios.post(url, payload, { headers })
            .then(response => {
                result = response.data;
            })
            .catch(err => {
                const message = 'ERROR ON API REQUEST';
                const method = 'TAVA_GoogleApi_requestPlaceAutocomplete';
                Utils.logError(message, method, err);
                throw new UnexpectedApiResponseException(err);
            })

        result = this._getAutocompleteFilteredResults(result, params.serviceRoute);

        return result;
    }

    _transformAutocompletePayload(result, route) {
        if(route === ServiceRoute.GOLF_SPEC) {
            Object.assign(result, { "includedPrimaryTypes": ["golf_course", "sports_club", "hotel", "athletic_field"]});
        }

        return result;
    }

    _getAutocompleteFilteredResults(result, route) {
        if (route === ServiceRoute.DESTINATION) {
            const excludedIds = new Set([
                'ChIJn_9uS6tVbEcRwSJWxl-gff4' // avoid city train station of VIA
            ]);
            const filtered = (result?.suggestions ?? []).filter((place) => !excludedIds.has(place?.placePrediction?.placeId));
            return { suggestions: filtered };
        } else if (route === ServiceRoute.QUICK) {
            const excludedIds = new Set([
                'ChIJn_9uS6tVbEcRwSJWxl-gff4' // avoid city train station of VIA
            ]);
            const filtered = (result?.suggestions ?? []).filter((place) => !excludedIds.has(place?.placePrediction?.placeId));
            return { suggestions: filtered };

        }

        return result;
    }
}

module.exports = new GooglePlacesAPI;