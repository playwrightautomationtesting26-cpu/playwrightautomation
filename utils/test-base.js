const base  = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataForOrder:
        {
            userEmail: "amitava2testing@gmail.com",
            passsword: "Amit@2010",
            productName: "IPHONE 13 PRO"
        }
    });