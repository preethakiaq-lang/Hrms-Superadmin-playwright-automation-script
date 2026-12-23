import {expect} from '@playwright/test'

export class Homepage{
    constructor(page) {
        this.page=page;
        this.dashboardcards=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5']")
        this.tenantgrowthsection=page.getByText(/Tenant Growth/).first()
        this.infrastucturetelemetrysection=page.getByText(/Microservices & Infrastructure TelemetryHEALTHY Postgres/).first()
        this.microservicesection=page.locator("//div[@class='bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm space-y-3']")
        //div[@class='p-5 space-y-5 bg-slate-50/50 min-h-screen text-slate-800']
       this.onboardingtrendsection=page.locator("//div[@class='bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm space-y-3']")
       this.infrastucturetelemetrysection=page.locator("//div[@class='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-1']")

    }
 
    
}