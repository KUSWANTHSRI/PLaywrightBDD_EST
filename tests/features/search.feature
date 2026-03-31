Feature: Search Functionality 
Scenario: to validate the search functionality  with valid source destination 
Given user is on train search page 
When user fills the  source 
And user fills the destination 
And user selects the date 
And user clicks on search button 
Then user should be redirected to list  available of trains 

Scenario: to validate  the search functionality with out destination 
Given user is on train search page
And user fills the  source
And user selects the date
Then user will get and error message 