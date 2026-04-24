Feature: Ecommerce validations
    @Regression
    Scenario: placing the order
        Given Login to Ecommerce application with "amitava2testing@gmail.com" and "Amit@2010"
        When Add "IPHONE 13 PRO" to Cart
        Then Verify "IPHONE 13 PRO" is displayed in the Cart
        When Enter valid details and place the order
        Then Verify Order is present in the OrderHistory


    @Validation
    Scenario Outline: Error validations
        Given Login to demo application with "<username>" and "<password>"
        Then Verify error message is displayed

        Examples:
            | username                       | password      | 
            | rahulshettyacademyy            | learning      |
            | rahulshettyacademyyyy          | learning      |


   