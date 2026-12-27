import {logger} from './Logger';

export class ActionsUtil{
    constructor(page){
        this.page = page;
    }

    async goto(url){
        try{
            await this.page.goto(url, {waitUntil:'networkidle'});
        }catch(error){
            logger.error(`URL is not valid: ${error}`);
        }
    }

    async isVisible(locator, description){
        try{
            await locator.waitFor({state:'visible', timeout:5000});
            logger.info(`${description} is Visible on Page`);
            return true;
        }catch(error){
            logger.error(`${description} is not visible on Page: ${error}`);
            return false;
        }
    }

    async click(locator, description='button'){
        try{
               if(await this.isVisible(locator, `${description}`)){
                 await locator.click();
                logger.info(`${description} button Clicked`);
               }
        }catch(error){
            logger.error(`${description} button cannot be Clicked: ${error}`);
        }
    }

    async inputText(locator, text,description='input field'){
        try{
            if(await this.isVisible(locator, text)){
                await locator.fill(text);
                logger.info(`${text} filled in ${description} `)
            }
        }catch(error){
            logger.error(`Not able to enter text: ${text} inside ${description} field: ${error}`);
        }
    }

    async getText(locator, description='Element'){
        try{
            if(await this.isVisible(locator,description)){
                logger.info(`Extracting text from ${locator}`);
               return await locator.textContent();
            }
        }catch{
            logger.error(`locator is not valid: ${locator}`);
        }
    }
    
}