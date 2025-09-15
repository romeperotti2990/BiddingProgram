// script.js

document.addEventListener("DOMContentLoaded", () => {
    const bidInputs = document.querySelectorAll("span input");
    const bidButtons = document.querySelectorAll("span button");
    const clearButton = document.querySelectorAll("button")[2]; // Third button is "Clear Bids"
    const bidsDisplay = document.getElementById("bids");
    const winnerDisplay = document.getElementById("Winner");

    let bids = [];

    bidButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            const bidderName = `Bidder ${index + 1}`;
            const bidValue = parseFloat(bidInputs[index].value);

            if (isNaN(bidValue) || bidValue <= 0) {
                alert("Please enter a valid positive number.");
                return;
            }

            bids.push({ name: bidderName, amount: bidValue });
            updateBids();
            updateWinner();
            bidInputs[index].value = ""; // Clear input after placing bid
        });
    });

    clearButton.addEventListener("click", () => {
        bids = [];
        bidsDisplay.textContent = "bids:";
        winnerDisplay.textContent = "Highest Bidder:";
    });

    function updateBids() {
        bidsDisplay.textContent = "bids: " + bids.map(b => `${b.name} - $${b.amount}`).join(", ");
    }

    function updateWinner() {
        if (bids.length === 0) {
            winnerDisplay.textContent = "Highest Bidder:";
            return;
        }

        const highest = bids.reduce((max, bid) => bid.amount > max.amount ? bid : max);
        winnerDisplay.textContent = `Highest Bidder: ${highest.name} ($${highest.amount})`;
    }
});
