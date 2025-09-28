function logMessage(message) {
  const logDiv = document.getElementById("log");
  const p = document.createElement("p");
  p.textContent = message;
  logDiv.appendChild(p);
  logDiv.scrollTop = logDiv.scrollHeight; // auto scroll
}

// Function that simulates a warehouse worker fetching an item
function fetchFromWarehouse(item) {
  return new Promise((resolve, reject) => {
    logMessage(`Worker: "Okay, I’ll fetch a ${item} from the warehouse. Please wait..."`);

    // Simulate time taken to fetch the item
    setTimeout(() => {
      let success = Math.random() > 0.3; // 70% chance success
      if (success) {
        resolve(`Worker: "Here is your ${item}!"`);
      } else {
        reject(`Worker: "Sorry, I couldn’t find the ${item} in the warehouse."`);
      }
    }, 3000);
  });
}

// Called when user clicks button
function requestItem() {
  logMessage("Desk Clerk: \"Customer asked for a box of tools.\"");
  
  fetchFromWarehouse("box of tools")
    .then(message => {
      logMessage(message);
      logMessage("Desk Clerk: \"Thank you, I'll give it to the customer.\"");
    })
    .catch(error => {
      logMessage(error);
      logMessage("Desk Clerk: \"I'll let the customer know we’re out of stock.\"");
    })
    .finally(() => {
      logMessage("--- Transaction complete ---");
    });
}
