const { body } = require('express-validator');
const CustomValidator = require('../../utils/customValidator.utils');
const { ServiceRoute } = require('../../utils/enums/service-route.enum');

exports.authInitSessionSchema = [
    body('user')
        .trim()
        .notEmpty()
        .withMessage('backend-require'),
    body('pass')
        .trim()
        .notEmpty()
        .withMessage('backend-require'),
    body('aud')
        .trim()
        .notEmpty()
        .withMessage('backend-require')
        .bail()
        .custom((route) => CustomValidator.validateEnum(route, ServiceRoute, 'serviceRoute'))
];