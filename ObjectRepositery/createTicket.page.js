class createTicket{
    constructor(page){
        this.subjectTf=page.locator('#subject');
        this.ttDropdown=page.locator('//select[@name="tasktype"]');
        this.pDropdown=page.locator('//select[@name="priority"]');
        this.descriptionTextArea=page.locator('//textarea[@name="description"]');
        this.sendButton=page.locator('//input[@value="Send"]');

    }
}
export default createTicket;