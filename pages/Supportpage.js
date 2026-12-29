import {expect} from '@playwright/test'
import { off } from 'node:cluster';

export class Supportpage{
    constructor(page) {
        this.page=page;
        this.supportbutton = page.getByRole("link", { name: "Support & Feedback", exact: true })
        this.supportbuttonheading=page.getByRole("heading", { name: "Platform Support & Feedback Management", level: 1 })
        this.supportbuttonpagedetails=page.getByText("Total Support Tickets", { exact: true }).locator("xpath=ancestor::*[contains(@class,'grid')][1]")
        this.totalSupportTickets=page.getByText("Total Support Tickets", { exact: true }).locator("xpath=following-sibling::*[1]")
        this.openEscalations=page.getByText("Open Escalations", { exact: true }).locator("xpath=following-sibling::*[1]")
        this.resolvedCases=page.getByText("Resolved Cases", { exact: true }).locator("xpath=following-sibling::*[1]")
        this.createsupportticketbutton=page.getByRole("button", { name: "Log Support Ticket", exact: true })
        this.createsupportticketheader=page.getByRole("heading", { name: "Log Support Ticket", exact: true })
        this.organisationname=page.getByPlaceholder("e.g. Acme Corp")
        this.subjectname=page.getByPlaceholder("e.g. Database connection latency")
        this.categorydropdown=page.getByRole("combobox").first()
   this.prioritydropdown=page.getByRole("combobox").nth(1)
   this.createbutton=page.getByRole("button", { name: "Create Ticket", exact: true }).last()
   this.successmessage =page.getByRole("alert").filter({hasText: /Support ticket logged successfully/,}).first()
    this.pagevisible=page.locator('table tbody tr')
    this.searchTickets=page.getByPlaceholder("Search tickets...")
}
    async verifysupportbutton(){
        await this.supportbutton.click()
    }
    async verifycreatesupportticketbutton(){
        await this.createsupportticketbutton.click()
    }   
    async verifyorganisationname(organisationname){
        await this.organisationname.fill(organisationname)
    }
    async verifysubjectname(subjectname){
        await this.subjectname.fill(subjectname)
    }
    async verifycategory(category){
        await this.categorydropdown.selectOption(category)
    }
    async verifypriority(priority){
        await this.prioritydropdown.selectOption(priority)
    }
    async clickcreatebutton(){
        await this.createbutton.click()
    }


}