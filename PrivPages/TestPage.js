class TestPage{

         constructor(page){
            this.page=page;
            this.uploadSingleFile=page.locator("#singleFileInput");
            this.UploadMultipleFile=page.locator("#multipleFilesInput");
         }


}
export default TestPage; 