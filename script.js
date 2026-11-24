var totalIncome = 0;
var totalExpenses = 0;
var balance = 0;

var allTransactions = [];

window.onload = function() {
    var userName = localStorage.getItem("budgetUserName");

    if (userName) {
        document.getElementById("user-name").textContent = userName;
    }
    
    var form = document.getElementById("transaction-form");
    
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        
        var descInput = document.getElementById("description").value;
        var amountInput = document.getElementById("amount").value;
        var typeInput = document.getElementById("type").value;
        var catInput = document.getElementById("category").value;
        var dateInput = document.getElementById("date").value;
        
        var numericAmount = parseFloat(amountInput);
      
        if (isNaN(numericAmount) || numericAmount <= 0) {
            alert("Please enter a valid amount!");
            return;
        }
        
        if (typeInput === "income") {
            totalIncome = totalIncome + numericAmount;
        } else if (typeInput === "expense") {
            totalExpenses = totalExpenses + numericAmount;
        }
        
        balance = totalIncome - totalExpenses;
        
        document.getElementById("total-income").innerHTML = "$" + totalIncome.toFixed(2);
        document.getElementById("total-expenses").innerHTML = "$" + totalExpenses.toFixed(2);
        document.getElementById("remaining-balance").innerHTML = "$" + balance.toFixed(2);
        
        var singleTransaction = {
            description: descInput,
            amount: numericAmount,
            type: typeInput,
            category: catInput,
            date: dateInput
        };
        
        allTransactions.push(singleTransaction);
        showHistoryTable();
        form.reset();
    });
};


function showHistoryTable() {
    var tableBody = document.getElementById("history-list");
    tableBody.innerHTML = "";
    
    for (var i = 0; i < allTransactions.length; i++) {
        var t = allTransactions[i];
        
        var row = document.createElement("tr");
        var dateCell = document.createElement("td");
        dateCell.innerHTML = t.date;
        var descCell = document.createElement("td");
        descCell.innerHTML = t.description;
        var catCell = document.createElement("td");
        catCell.innerHTML = t.category;
        var typeCell = document.createElement("td");
        typeCell.innerHTML = t.type;
        var amountCell = document.createElement("td");
        if (t.type === "income") {
            amountCell.innerHTML = "+$" + t.amount.toFixed(2);
            amountCell.style.color = "green";
        } else {
            amountCell.innerHTML = "-$" + t.amount.toFixed(2);
            amountCell.style.color = "red";
        }
        
        row.appendChild(dateCell);
        row.appendChild(descCell);
        row.appendChild(catCell);
        row.appendChild(typeCell);
        row.appendChild(amountCell);
        
        tableBody.appendChild(row);
    }
}
