

export function RegistrationData(overrides = {}) {
    return {
        "first_name": "automation1",
        "last_name": "automation",
        "dob": "2000-02-11",
        "phone": "01234567890",
        "email": "saifakh06@gmail.com",
        "password": "Saif@0604",
        "address": {
            "street": "Schmeler Manors",
            "city": "North Rodger",
            "state": "Maryland",
            "country": "IN",
            "postal_code": "123456"
        },
        ...overrides
    }
}