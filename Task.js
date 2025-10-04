const vendingMachine = (itemCode, amountGiven) => {
  // Define prices
  let chocolate = 50;
  let chips = 30;
  let drink = 20;

  if (itemCode === "A1") {
    console.log("You chose Chocolate ");
    if (amountGiven > chocolate) {
      let extra = amountGiven - chocolate;
      console.log(`Purchase successful! Take your Chocolate and Rs ${extra}/- back.`);
    } else if (amountGiven < chocolate) {
      let need = chocolate - amountGiven;
      console.log(`Not enough money! Please insert Rs ${need}/- more for Chocolate.`);
    } else {
      console.log("Perfect amount! Enjoy your Chocolate ");
    }
  } 
  
  else if (itemCode === "A2") {
    console.log("You chose Chips ");
    if (amountGiven > chips) {
      let extra = amountGiven - chips;
      console.log(`Purchase successful! Take your Chips and Rs ${extra}/- back.`);
    } else if (amountGiven < chips) {
      let need = chips - amountGiven;
      console.log(`Not enough money! Please insert Rs ${need}/- more for Chips.`);
    } else {
      console.log("Perfect amount! Enjoy your Chips ");
    }
  } 
  
  else if (itemCode === "A3") {
    console.log("You chose Drink ");
    if (amountGiven > drink) {
      let extra = amountGiven - drink;
      console.log(`Purchase successful! Take your Drink and Rs ${extra}/- back.`);
    } else if (amountGiven < drink) {
      let need = drink - amountGiven;
      console.log(`Not enough money! Please insert Rs ${need}/- more for Drink.`);
    } else {
      console.log("Perfect amount! Enjoy your Drink ");
    }
  } 
  
  else {
    console.log("Invalid Code! Please select A1, A2, or A3.");
  }
};

// Example run
vendingMachine("A1", 20);
