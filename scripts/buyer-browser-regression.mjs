import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage();
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR:',e.message);});
 await page.goto('http://127.0.0.1:4173/services/buyer-page');
 const section=page.locator('#buyer-assessment');
 try{await section.waitFor({state:'visible',timeout:10000});}catch(e){console.error('URL:',page.url(),'BODY:',(await page.locator('body').innerText()).slice(0,2000));throw e;}
 await page.getByRole('link',{name:'Start Your Buyer Assessment',exact:true}).first().click();
 assert.equal(await section.getAttribute('data-source-cta'),'hero');
 await page.getByLabel('What are you looking to achieve through this property purchase?',{exact:false}).selectOption({index:1});
 await page.getByRole('button',{name:'Continue'}).click();
 await page.getByLabel('Where would you ideally like to buy?').fill('Port Harcourt');
 await page.getByRole('button',{name:'Continue'}).click();
 await page.getByLabel('I have not established a definite budget').check();
 await page.getByLabel('How are you approaching the purchase financially?').selectOption({index:1});
 await page.getByRole('button',{name:'Continue'}).click();
 await page.getByLabel('When are you looking to purchase?').selectOption({index:1});
 await page.getByLabel('How far along are you in your search?').selectOption({index:1});
 await page.getByRole('button',{name:'Continue'}).click();
 await page.getByLabel(/Do you already have a specific property/).selectOption({index:1});
 await page.getByRole('button',{name:'Continue'}).click();
 await page.getByRole('button',{name:'Continue'}).click();
 await page.getByLabel('Full name').fill('Test Buyer');
 await page.getByLabel('Email address').fill('buyer@example.com');
 await page.getByLabel('Preferred phone number').fill('+2348000000000');
 await page.getByLabel('Country or location of residence').fill('Nigeria');
 await page.getByLabel('Preferred contact channel').selectOption('Email');
 await page.getByRole('button',{name:'Continue'}).click();
 assert.equal(await page.getByRole('button',{name:'Submit Buyer Assessment'}).isDisabled(),true);
 await page.getByRole('button',{name:'Back'}).click();
 assert.equal(await page.getByLabel('Full name').inputValue(),'Test Buyer');
 await page.getByRole('link',{name:'Start a Distress Property Buyer Assessment'}).click();
 assert.equal(await section.getAttribute('data-source-cta'),'distress');
 assert.equal(await page.getByLabel("What best describes the property purchase you're considering?").inputValue(),'distress');
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
