import { Dashboard } from './ui/pages/Dashboard';
import{LoginPage} from './ui/pages/LoginPage';

export class PageManager{
    constructor(page){
        this.page = page;
        this.cache = new Map();
    }

    getPages(pageName){
        if(!this.cache.has(pageName)){
            this.cache.set(pageName, new pageName(this.page));
        }

        return this.cache.get(pageName);
    }
    
    get loginPage(){
        return this.getPages(LoginPage);
    }
    get dashBoardPage(){
        return this.getPages(Dashboard);
    }
    
}