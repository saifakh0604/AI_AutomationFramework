import {test as base, expect,request} from '@playwright/test';
import {PageManager} from '../PageManager';
import { ServiceManager } from '../ServiceManager';

export const test = base.extend({
    pageFactory: async({page},use)=>{
        await use(new PageManager(page));
    },

    serviceFactory: async({request},use)=>{
        await use(new ServiceManager(request))
    }
});

export {expect};