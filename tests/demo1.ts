import { expect, type Locator, type Page } from '@playwright/test';


let message1 : string = "Hello";
message1 = "bye";
console.log(message1);

let age1: number = 20;
console.log(age1);

let isActive : boolean = false;

let numberArray : number[] = [1,2, 3];
let data : any = "this could be anything";
data = 42;

function add(a:number, b:number): number
{
    return a+b;

}
add(3,4);

let user: {name:String,age:number,location:string} = {name:"Bob",age:22,location:"DElhi"}
user.location = "Hydrabd"

class CartPage {

    page : Page;
    cartProducts : Locator;
    productsText : Locator;
    cart : Locator;
    checkoutBtn : Locator;
    orders : Locator;

    constructor(page: any) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("button[routerlink*='cart'] [class*='cart']");
        this.checkoutBtn = page.locator("text=Checkout")
        this.orders = page.locator("button[routerlink*='myorders'] i[class*='handshake']");
    }

}