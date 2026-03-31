import {Page,expect} from '@playwright/test'


export class SearchPOM {

    readonly page: Page;
    readonly sourceInput;
    readonly  destination;
    readonly date;
    readonly searchbutton;
    constructor (page:Page){
        this.page=page;
        this.sourceInput=page.locator("#txtfromcity")
        this.destination=page.locator("#txtdesticity")
        this.date=page.locator("#todayDateName")
        this.searchbutton=page.locator("#SearchAll")

    }


    async  FillSource(source:string){

        if(!source ||source.trim()===''){
            return;
        }
        // await this.sourceInput.click()
        await this.sourceInput.fill(source)
        try{

            const sourceoption=this.page.locator('//div',{hasText:source}).first();
            // await sourceoption.waitFor({state:'visible',timeout:5000})
            await sourceoption.click();
        }
        catch(error){
            console.log(`Could not find source option for: ${source}`);

        }
    }
    async Filldestination(to:string){

        if(!to|| to.trim()==''){
            return ;
        }
        

        // await this.destination.click
        await this.destination.fill(to)

        try {
            const destinationoption= this.page.locator('//div',{hasText:to}).first();
            // await destinationoption.waitFor({state:'visible',timeout:5000})
            await destinationoption.click();
            
        } catch (error) {
            
        }
    }
    async selectDate(){
        await this.date.click()
    }
    async performSearch(){
        await this.searchbutton.click();
    }

 





}