// Q1;

let books = [
  "The Midnight Library",
  "The Alchemist",
  "1984",
  "The Kite Runner",
  "The Hitchhiker's Guide to the Galaxy",
  "Sapiens",
];

alert("Welcome to our library");
let usersearch = +prompt(
  "1.Issued Book \n 2.ReturnBook \n 3.Search Book \n 4.Show All Books \n \n Choose a Number of you want",
);

if (usersearch == 1) {
  let issued = prompt("Enter a book name");

  for (let i = 0; i < books.length; i++) {
    if (issued == books[i]) {
      books.splice(i, 1);
      alert("Issued completed");
      console.log(books[i]);
      break;
    }
    if (i == books.length - 1) {
      alert("Book not available");
    }
  }
}

if (usersearch == 2) {
  let ReturnBook = prompt("Enter a book Name");
  books.unshift(ReturnBook);
  console.log(books);
}

if (usersearch == 3) {
  let search = prompt("Enter a book name");
  for (let i = 0; i < books.length; i++) {
    if (search == books[i]) {
      alert("Book is Availeble");
      break;
    }
    if (i == books.length - 1) {
      alert("Book is Not Available");
      break;
    }
  }
}

if (usersearch == 4) {
  for (let j = 0; j < books.length; j++) {
    alert("book Number: " + (j + 1) + " " + books[j]);
  }
}

// Q2;

// let number = 12;
// alert("Wellcome to our game: Gusse the Number")
// for (let i = 1; i <= 5; i++) {
//   let usernum = +prompt("Enter your Number");
//   if (number == usernum) {
//     alert("Coggratulation! You won " + " on a " + i + " attempts");
//     break;
//   }

//   if (number !== usernum) {
//     alert(
//       "Try Again you have Total 5 Atempts , Your " + i + " attempt is Wrong",
//     );
//   }
//   if (i == 5) {
//     alert("Better Luck next time , the correct answer was " + number);
//   }
// }

// Q3;

// let availableSeats = [1, 4, 6, 7, 8, 9, 10];
// let userOption = +prompt(
//   "1. Book seat \n 2. Cancel Booking \n 3. Show Avaible seats \n\n chose a number of you want",
// );
// let bookedSeats = [2, 3, 5];

// if (userOption == 1) {
//   let bookingSeat = prompt("Which seat you want to book");

//   for (let i = 0; i < availableSeats.length; i++) {
//     if (bookingSeat == availableSeats[i]) {
//       alert("Seat " + bookingSeat + " is available , Enjoy your ride");
//       availableSeats.splice(i, 1);
//       bookedSeats.unshift(userOption);
//       console.log(bookedSeats);
//       console.log(availableSeats);
//       break;
//     }
//     if (bookedSeats !== availableSeats) {
//       alert("Seat is already booked");
//       break;
//     }
//   }
// }

// if (userOption == 2) {
//   let userCancle = +prompt("Which seat you to cancle");
//   for (let j = 0; j < bookedSeats.length; j++) {
//     if (userCancle == bookedSeats[j]) {
//       bookedSeats.splice(j, 1);
//       availableSeats.push(userCancle);
//       console.log(availableSeats);
//       console.log(bookedSeats);

//       alert("Seat Cancle conform");
//       break;
//     }
//     if (userCancle !== bookedSeats[j]) {
//       alert("Seat is not found in Booked Section");
//       break;
//     }
//   }
// }

// if (userOption == 3) {
//   for (let k = 0; k < availableSeats.length; k++) {
//     console.log(availableSeats[k]);
//   }
//   console.log("This seats are Booked " + bookedSeats);
// }
