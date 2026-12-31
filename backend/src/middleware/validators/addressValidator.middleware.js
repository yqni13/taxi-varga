const { body } = require('express-validator');
const CustomValidator = require('../../utils/customValidator.utils');
const { LanguageOption } = require('../../utils/enums/lang-option.enum');
const { ServiceRoute } = require('../../utils/enums/service-route.enum');

exports.autocompleteSchema = [
    body('address')
        .trim()
        .notEmpty()
        .withMessage('backend-required'),
    body('language')
        .trim()
        .notEmpty()
        .withMessage('backend-required')
        .bail()
        .custom((value) => CustomValidator.validateEnum(value, LanguageOption, 'language')),
    body('sessionToken')
        .trim()
        .notEmpty()
        .withMessage('backend-required'),
    body('serviceRoute')
        .trim()
        .notEmpty()
        .withMessage('backend-required')
        .bail()
        .custom((route) => CustomValidator.validateEnum(route, ServiceRoute, 'serviceRoute'))
];

exports.placeSchema = [
    body('placeId')
        .trim()
        .notEmpty()
        .withMessage('backend-required'),
    body('language')
        .trim()
        .notEmpty()
        .withMessage('backend-required')
        .bail()
        .custom((value) => CustomValidator.validateEnum(value, LanguageOption, 'language')),
    body('sessionToken')
        .trim()
        .notEmpty()
        .withMessage('backend-required')
];

exports.geocodeSchema = [
    body('latitude')
        .trim()
        .notEmpty()
        .withMessage('backend-required'),
    body('longitude')
        .trim()
        .notEmpty()
        .withMessage('backend-required'),
    body('language')
        .trim()
        .notEmpty()
        .withMessage('backend-required')
        .bail()
        .custom((value) => CustomValidator.validateEnum(value, LanguageOption, 'language')),
];