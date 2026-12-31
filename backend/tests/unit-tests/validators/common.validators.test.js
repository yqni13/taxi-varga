const CustomValidators = require('../../../src/utils/customValidator.utils');
const { LanguageOption } = require('../../../src/utils/enums/lang-option.enum');
const { ServiceRoute } = require('../../../src/utils/enums/service-route.enum');

describe('CustomValidator tests, priority: no model specification', () => {

    describe('Testing valid fn calls', () => {

        test('fn: validateEnum, params: <enumObj> = ServiceRoute', () => {
            const mockParam_enumObj = ServiceRoute;
            const mockParam_enumName = 'serviceRoute';
            const expectResult = true;

            Object.values(mockParam_enumObj).forEach((value) => {                
                expect(CustomValidators.validateEnum(
                    value,
                    mockParam_enumObj,
                    mockParam_enumName
                )).toBe(expectResult);
            })
        })

        test('fn: validateEnum, params: <enumObj> = LanguageOption', () => {
            const mockParam_enumObj = LanguageOption;
            const mockParam_enumName = 'language';
            const expectResult = true;

            Object.values(mockParam_enumObj).forEach((value) => {                
                expect(CustomValidators.validateEnum(
                    value,
                    mockParam_enumObj,
                    mockParam_enumName
                )).toBe(expectResult);
            })
        })
    })

    describe('Testing invalid fn calls', () => {

        test('fn: validateEnum, params: invalid <value> by value', () => {
            const mockParam_value = 'invalid-value';
            const mockParam_enumObj = ServiceRoute;
            const mockParam_enumName = 'serviceRoute';
            const expectResult = `backend-invalid-entry#${mockParam_enumName}`;

            expect(() => {
                CustomValidators.validateEnum(
                    mockParam_value,
                    mockParam_enumObj,
                    mockParam_enumName
                );
            }).toThrow(expectResult);
        })

        test('fn: validateEnum, params: invalid <language> by key', () => {
            const mockParam_value = { INVALID: ServiceRoute.GOLF_SPEC };
            const mockParam_enumObj = ServiceRoute;
            const mockParam_enumName = 'serviceRoute';
            const expectResult = `backend-invalid-entry#${mockParam_enumName}`;
            
            expect(() => {
                CustomValidators.validateEnum(
                    mockParam_value,
                    mockParam_enumObj,
                    mockParam_enumName
                );
            }).toThrow(expectResult);
        })
    })
})