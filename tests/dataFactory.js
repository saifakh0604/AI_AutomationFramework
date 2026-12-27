import {faker} from '@faker-js/faker';

export const dataFactory = ()=>{
    return {
        email : faker.internet.email(),
        password: faker.internet.password(),
    }
}