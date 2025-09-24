// script.js

document.addEventListener("DOMContentLoaded", () => {
    const bidInputs = document.querySelectorAll("span input");
    const bidButtons = document.querySelectorAll("span button");
    const clearButton = document.querySelectorAll("button")[2]; // Third button is "Clear Bids"
    const bidsDisplay = document.getElementById("bids");
    const winnerDisplay = document.getElementById("Winner");

    let bids = JSON.parse(localStorage.getItem("bids")) || [];

    bidButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            handleBidInput(index);
        });
    });

    bidInputs.forEach((input, index) => {
        input.addEventListener("keydown", function(event) {
            if (event.key != 'Enter'){
                return
            }
            handleBidInput(index);
        });
    });

    clearButton.addEventListener("click", () => {
        bids = [];
        localStorage.setItem("bids", []);
        bidsDisplay.textContent = "bids:";
        winnerDisplay.textContent = "Highest Bidder:";
    });

    function handleBidInput(index){
        const bidderName = `Bidder ${index + 1}`;
        const bidValue = parseFloat(bidInputs[index].value);

        if (isNaN(bidValue) || bidValue <= 0 || !/^\d+(\.\d{1,2})?$/.test(bidInputs[index].value)) {
            alert("Please enter a valid positive number with up to two decimal places.");
            return;
        }


        let displayValue = bidValue;
        if (bidValue > 999) {
            const units = ["K", "M", "B", "T", "Q"];
            const order = Math.floor(Math.log10(bidValue) / 3);
            const unit = units[order - 1];

            let scaled = bidValue / Math.pow(1000, order);
            let rounded = Math.round(scaled * 100) / 100;
            displayValue = rounded.toString().replace(/\.0$/, "").replace(/(\.\d)0$/, "$1") + unit;
        }

        bids.push({ name: bidderName, amount: bidValue, display: displayValue });
        updateBids();
        updateWinner();
        bidInputs[index].value = ""; // Clear input after placing bid
    }

    function updateBids() {
        bidsDisplay.innerHTML =
            "bids: <br>" + bids.map(b => `${b.name} - $${b.display}`).join("<br>");
        localStorage.setItem("bids", JSON.stringify(bids));
    }

    function updateWinner() {
        if (bids.length === 0) {
            winnerDisplay.textContent = "Highest Bidder:" ;
            return;
        }

        const highest = bids.reduce((max, bid) => bid.amount > max.amount ? bid : max);
        winnerDisplay.textContent = `Highest Bidder: ${highest.name} ($${highest.display})`;
    }

    updateBids();
    updateWinner();
});
