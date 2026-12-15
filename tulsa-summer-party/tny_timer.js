
/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 9
   Review Assignment

   Event Timer
   Author: Joshua Voisard
   Date:   12/7/2026

*/

// Apply strict mode
"use strict";

// Run the showClock function immediately
showClock();

// Update the clock every second
setInterval(showClock, 1000);

// Function to display the current date and countdown clock
function showClock() {

   // Step 1: Create a Date object for May 19, 2021 at 9:31:27 a.m.
   let thisDay = new Date();

   // Step 2: Get the local date and time
   let localDate = thisDay.toLocaleDateString();
   let localTime = thisDay.toLocaleTimeString();

   // Step 3: Display the date and time
   document.getElementById("currentTime").innerHTML =
      "<span>" + localDate + "</span><span>" + localTime + "</span>";

   // Step 4: Get the next July 4th
   let j4Date = nextJuly4(thisDay);

   // Step 5: Set the countdown to 9 p.m.
   j4Date.setHours(21);

   // Step 6: Calculate days, hours, minutes, and seconds remaining
   let days = (j4Date - thisDay) / (1000 * 60 * 60 * 24);
   let hrs = (days - Math.floor(days)) * 24;
   let mins = (hrs - Math.floor(hrs)) * 60;
   let secs = (mins - Math.floor(mins)) * 60;

   // Step 7: Display the countdown values rounded down
   document.getElementById("dLeft").textContent = Math.floor(days);
   document.getElementById("hLeft").textContent = Math.floor(hrs);
   document.getElementById("mLeft").textContent = Math.floor(mins);
   document.getElementById("sLeft").textContent = Math.floor(secs);
}

// Function to determine the next July 4th
function nextJuly4(currentDate) {
   var cYear = currentDate.getFullYear();
   var jDate = new Date("July 4, 2021");
   jDate.setFullYear(cYear);
   if ((jDate - currentDate) < 0) jDate.setFullYear(cYear + 1);
   return jDate;
}
