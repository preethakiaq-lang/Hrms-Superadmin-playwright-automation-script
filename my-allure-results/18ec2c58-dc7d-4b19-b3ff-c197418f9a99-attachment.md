# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\Suppotandfeedback.feature.spec.js >> HRMS super Admin panel userandroles management >> Creating new support ticket >> Example #2
- Location: .features-gen\features\Suppotandfeedback.feature.spec.js:29:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[text()=\'Log Support Ticket\']')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - region "Notifications Alt+T"
  - generic [ref=e3]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Toggle Sidebar" [ref=e7] [cursor=pointer]
          - generic [ref=e9]:
            - generic [ref=e10]: HRMS
            - generic [ref=e11]: Platform Super Admin
        - textbox "Search tenants, subscriptions, modules..." [ref=e16]
        - generic [ref=e17]:
          - generic [ref=e18]: Cluster Healthy
          - button "Notifications" [ref=e21] [cursor=pointer]
          - button "S superadmin@hrms.com Root Administrator" [ref=e26] [cursor=pointer]:
            - generic [ref=e27]: S
            - generic [ref=e28]:
              - generic [ref=e29]: superadmin@hrms.com
              - generic [ref=e30]: Root Administrator
    - generic [ref=e33]:
      - complementary [ref=e35]:
        - generic [ref=e36]:
          - generic [ref=e42]:
            - generic [ref=e43]: Super Admin
            - generic [ref=e44]: Platform Console
          - textbox "Search navigation..." [ref=e50]
        - generic [ref=e51]:
          - link "Global Dashboard" [ref=e52] [cursor=pointer]:
            - /url: /dashboard
          - link "Tenant Management" [ref=e59] [cursor=pointer]:
            - /url: /tenant
          - button "Users & Roles" [ref=e66] [cursor=pointer]
          - link "Subscription & Billing" [ref=e76] [cursor=pointer]:
            - /url: /subscription_billing
          - link "Notification Templates" [ref=e82] [cursor=pointer]:
            - /url: /notification_templates
          - link "Analytics & Reports" [ref=e87] [cursor=pointer]:
            - /url: /analytics_reports
          - link "Support & Feedback" [active] [ref=e91] [cursor=pointer]:
            - /url: /support_feedback
        - generic [ref=e97]:
          - generic [ref=e98]: Services Online
          - generic [ref=e101]: 13/13
      - generic [ref=e103]:
        - generic [ref=e104]:
          - generic [ref=e105]:
            - heading "Platform Support & Feedback Management" [level=1] [ref=e106]
            - paragraph [ref=e110]: Resolve tenant escalation tickets, monitor response turnaround, and capture feedback
          - button "Log Support Ticket" [ref=e111] [cursor=pointer]
        - generic [ref=e113]:
          - generic [ref=e115]:
            - text: Total Support Tickets
            - generic [ref=e116]: "0"
          - generic [ref=e121]:
            - text: Open Escalations
            - generic [ref=e122]: "0"
          - generic [ref=e128]:
            - text: Resolved Cases
            - generic [ref=e129]: "0"
        - generic [ref=e134]:
          - generic [ref=e135]:
            - heading "Tenant Support Tickets" [level=2] [ref=e136]
            - textbox "Search tickets..." [ref=e141]
          - generic [ref=e142]:
            - heading "No Support Tickets Active" [level=3] [ref=e147]
            - paragraph [ref=e148]: There are currently no outstanding escalation tickets from tenant organizations.
            - button "Create Ticket" [ref=e149] [cursor=pointer]
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | import { off } from 'node:cluster';
  3  | 
  4  | export class Supportpage{
  5  |     constructor(page) {
  6  |         this.page=page;
  7  |         this.supportbutton = page.locator("//span[text()='Support & Feedback']")
  8  |         this.supportbuttonheading=page.locator("//h1[text()='Platform Support & Feedback Management']")
  9  |         this.supportbuttonpagedetails=page.locator("//div[@class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5']")
  10 |         this.createsupportticketbutton=page.locator("//button[text()='Log Support Ticket']")
  11 |         this.createsupportticketheader=page.locator("//h3[text()='Log Support Ticket']")
  12 |         this.organisationname= page.locator("//input[@placeholder='e.g. Acme Corp']")
  13 |         this.subjectname= page.locator("//input[@placeholder='e.g. Database connection latency']")
  14 |         this.categorydropdown=page.locator("//select[@class='w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white']")
  15 |    this.prioritydropdown=page.locator("//select[@class='w-full text-xs py-2 px-3 border border-slate-300 rounded-md focus:border-red-500 outline-none bg-white']")
  16 |    this.createbutton=page.locator("//button[@type='submit']")
  17 |    this.successmessage =page.getByRole("alert").filter({hasText: /Support ticket logged successfully/,}).first()
  18 |     this.pagevisible=page.locator('table tbody tr')
  19 | }
  20 |     async verifysupportbutton(){
  21 |         await this.supportbutton.click()
  22 |     }
  23 |     async verifycreatesupportticketbutton(){
> 24 |         await this.createsupportticketbutton.click()
     |                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  25 |     }   
  26 |     async verifyorganisationname(organisationname){
  27 |         await this.organisationname.fill(organisationname)
  28 |     }
  29 |     async verifysubjectname(subjectname){
  30 |         await this.subjectname.fill(subjectname)
  31 |     }
  32 |     async verifycategory(category){
  33 |         await this.categorydropdown.selectOption(category)
  34 |     }
  35 |     async verifypriority(priority){
  36 |         await this.prioritydropdown.selectOption(priority)
  37 |     }
  38 |     async clickcreatebutton(){
  39 |         await this.createbutton.click()
  40 |     }
  41 | 
  42 | 
  43 | }
```