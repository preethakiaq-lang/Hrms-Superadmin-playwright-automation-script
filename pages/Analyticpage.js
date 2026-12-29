import {expect} from '@playwright/test'
import { off } from 'node:cluster';

export class Analyticspage{
    constructor(page) {
        this.page=page;
       this.analyticspage=page.getByRole("link", { name: "Analytics & Reports", exact: true })
       this.analyticspagecontent=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5']")
       this.analyticspageheader=page.getByRole("heading", { name: "Platform Analytics & Operational Reports", level: 1 })
       this.totalorganizations=page.getByText("Total Organizations", { exact: true }).locator("xpath=following-sibling::*[1]")
       this.totalallocatedlicenses=page.getByText("Allocated Licenses", { exact: true }).locator("xpath=following-sibling::*[1]")
       this.monthlyrevenue=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[3]")
       this.microserviceshealth=page.locator("(//div[@class='text-xl font-bold text-slate-900 mt-1'])[4]")
       this.tenanttelemetry=page.locator("//h2[text()='Tenant Provisioning & Telemetry Log']")
this.telemetrycontent =page.locator("//div[contains(@class,'flex flex-col items-center justify-center p-8 text-center bg-white rounded-xl border border-slate-200/80 shadow-xs')]")
this.refreshbutton = page.getByRole("button", { name: "Refresh Reports", exact: true })
      // this.telemetrytable=page.getByRole("table")
      this.telemetrytable=page.getByRole("table").locator("tbody tr td:nth-child(5)")
      this.telemtrytable2=page.getByRole("table").locator("tbody tr td:nth-child(3)")
       this.subscriptionplanheading=page.getByRole("heading", { name: "Subscription Plan Breakdown Report", level: 2 })
       this.notenantmessage=page.getByRole("heading", { name: "No Tenants Provisioned", level: 3 })
    }
   
    async verifyanalyticspage(){
        await this.analyticspage.click()    

    }
   async refreshbuttonclick(){
        await this.refreshbutton.click()
    }
   async getSubscriptionPlanBreakdownText(){
        return this.subscriptionplanheading.evaluate((heading) => {
            let element = heading;
            for (let depth = 0; element && depth < 8; depth++, element = element.parentElement) {
                const text = element.textContent || "";
                if (text.includes("Professional") && text.includes("Business")) {
                    return text;
                }
            }
            return "";
        });
   }
}