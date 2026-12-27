import Ajv from 'ajv';
//import addFormats from 'ajv-formats';

const ajv = new Ajv({allErrors : true});
//addFormats(ajv);

export function assertValidSchema(schema, data){
    const validate = ajv.compile(schema);
    const valid = validate(data);

    if(!valid){
        throw new Error(`Schema validate failed: /n${JSON.stringify(validate.errors, null, 2)}`);
    }
}