"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Case Problem 1

   Author: Joshua Voisard
   Date: 12/7/2026
   
   Filename: tc_cart.js

*/

// Declare the order total
var orderTotal = 0;

// Create the shopping cart table
var cartHTML = "<table>" +
   "<tr>" +
   "<th>Item</th><th>Description</th><th>Price</th><th>Qty</th><th>Total</th>" +
   "</tr>";

// Loop through each item in the order
for (var i = 0; i < item.length; i++) {

   // Add the item image
   cartHTML += "<tr>" +
      "<td><img src='tc_" + item[i] + ".png' alt='item' /></td>";

   // Add the description, price, and quantity
   cartHTML += "<td>" + itemDescription[i] + "</td>" +
      "<td>$" + itemPrice[i] + "</td>" +
      "<td>" + itemQty[i] + "</td>";

   // Calculate the cost of the items ordered
   var itemCost = itemPrice[i] * itemQty[i];

   // Add the item cost to the table
   cartHTML += "<td>$" + itemCost + "</td></tr>";

   // Update the running order total
   orderTotal += itemCost;
}

// Add the subtotal and close the table
cartHTML += "<tr>" +
   "<td colspan='4'>Subtotal</td>" +
   "<td>$" + orderTotal.toFixed(2) + "</td>" +
   "</tr>" +
   "</table>";

// Display the shopping cart
document.getElementById("cart").innerHTML = cartHTML;