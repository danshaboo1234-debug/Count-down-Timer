// // total countdown time in second (10 minutes * 60 seconds)
// let countdownTime = 10 * 60;
// // 10 minutes into seconds

// // function to update the timer display evert second'
// let updateTimer = () =>{
//   // calculate remaining minutes from total seconds
//   let minutes = math.floor(countdownTime / 60);
//   // calculate reaming seconds after  extracting minutes
//   let seconds = countdownTime % 60;
//   // update timer text in the html with padded format (e.g 09 : 05)
//   document.querySelector("p").textContent = `${String(minutes).padStart( 2,  '0')}:${String(seconds).padStart(2 , '0')}`;

//   // check if time is still remaining 
//   if(countdownTime > 0){
//     // Reduce countdown time by 1 second
//     countdownTime --;
//   }else{
//     // stop the timer once countdown reduces zero
//     clearInterval(timerInterval);
//     // show the final massage when time is up!
//     document.querySelector("p").textContent = "Time is up";
//   }
// }
// // start the timer and call update timer evert 1000 millissecond (1 second)
// let timerInterval = (updateTimer, 1000);

// Total countdown time in seconds (10 minutes × 60 seconds)
let countdownTime = 10 * 60; // 600 seconds

// Function to update the timer display every second
let updateTimer = () => {
  //  Fix: 'Math' should be capitalized (JavaScript is case-sensitive)
  let minutes = Math.floor(countdownTime / 60); // Calculate remaining minutes
  let seconds = countdownTime % 60; // Calculate remaining seconds

  //  Update the timer text in the HTML using padded format (e.g. 09:05)
  document.querySelector("p").textContent =
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  //  Check if time is still remaining
  if (countdownTime > 0) {
    countdownTime--; // Reduce countdown time by 1 second
  } else {
    clearInterval(timerInterval); // Stop the timer when time reaches zero
    document.querySelector("p").textContent = "Time is up"; // Show final message
  }
};

//  Fix: setInterval needs to be called properly
let timerInterval = setInterval(updateTimer, 1000); // Call updateTimer every 1000ms (1 second)
