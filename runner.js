
import { Browser, Builder, By,Key }from "selenium-webdriver";

const driver =new Builder().forBrowser(Browser.CHROME).build();

const firstName="Rabeya";
const lastName="Bosri";
const email="rabeya1012000@gmail.com";
const gneder="Female";
const mobileNumber="65512550";
const hobbiles=["Sports","Music"];
const subject="Computer Science";
const date ="05 December 2000"; 

let day="";
let year="";
let month="";


async function testRunner() {
    await driver.get("https://demoqa.com/");
    await driver.sleep(2000);
    await driver.manage().window().maximize();
   await driver.findElement(By.xpath("//h5[text()='Forms']")).click();
   await driver.findElement(By.xpath("//a[contains(@href,'practice-form')]")).click();
    await driver.sleep(2000);
   await driver.findElement(By.id("firstName")).sendKeys(firstName);
   await driver.findElement(By.id("lastName")).sendKeys(lastName);
   await driver.findElement(By.id("userEmail")).sendKeys(email);
   await  driver.findElement(By.xpath(`//label[text()='${gneder}']`)).click();
    await driver.findElement(By.id("userNumber")).sendKeys(mobileNumber);

  day =date.split("")[0];
  
 month =date.split("")[1];
  
 year =date.split("")[2];

    await driver.findElement(By.id("dateOfBirthInput")).click();
    await driver.findElement(By.className("react-datepicker__month-select")).click();
     
    await driver.findElement(By.xpath(`//option[text()='${month}']`)).click();
    await driver.findElement(By.className("react-datepicker__year-select")).click();
    await driver.findElement(By.xpath(`//option[text()='${year}']`)).click();
     await driver.sleep(2000);
    await driver.findElement(By.xpath(`//div[contains(@aria-label,'${month}') and text()='${day}']`)).click();
    await driver.findElement(By.id("subjectsInput")).sendKeys(subject);
    await driver.sleep(2000);
    await driver.findElement(By.xpath(`//div[@role='option' and contains(text(),'${subject}')]`)).click();

for (let i = 0; i < hobbiles.length; i++){
    await driver.findElement(By.xpath(`//label[text()='${hobbiles[i]}']/..//input[contains(@id,'hobbies-checkbox')]`)).click();
    await driver.sleep(1000); 

    }

    await driver.findElement(By.id("uploadPicture")).sendKeys("c:\\New folder\\Desktop\\upoma\\SQA UPOMA\\ASS1\\get api.png")

    await driver.sleep(5000);
    await driver.quit();
}
testRunner();