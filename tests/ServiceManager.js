
import { LoginService } from "./api/services/LoginService";
import { BrandService } from "./api/services/BrandService";

export class ServiceManager {
    constructor(request) {
        this.request = request;
        this.cache = new Map();
    }

    // Renamed from getPages to getService for clarity
    getService(serviceClass) {
        if (!this.cache.has(serviceClass)) {
            this.cache.set(serviceClass, new serviceClass(this.request));
        }
        return this.cache.get(serviceClass);
    }

    get loginService(){
        return this.getService(LoginService);
    }

    get brandService(){
        return this.getService(BrandService);
    }
}