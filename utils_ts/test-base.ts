import {test as baseTest} from '@playwright/test';

interface TestDataForOrder
{
    userEmail:string;
    passsword:string;
    productName:string;

}


export const customtest = baseTest.extend<{testDataForOrder: TestDataForOrder}>(
    {
        testDataForOrder:
        {
            userEmail: "amitava2testing@gmail.com",
            passsword: "Amit@2010",
            productName: "IPHONE 13 PRO"
        }
    });