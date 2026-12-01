var totalIncome = 0;
var totalExpenses = 0;
var balance = 0;

var allTransactions = [];

window.onload = function() {
    
    // Login form handler
    var loginForm = document.getElementById("login");
    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault();

            var userName = document.getElementById("name").value.trim();
            var email = document.getElementById("email").value.trim();
            var password = document.getElementById("password").value;

            // Check for empty name or email
            if (userName === "") {
                alert("Please enter your name.");
                return;
            }

            if (email === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            var hasMinLength = password.length >= 8;
            var hasUppercase = /[A-Z]/.test(password);
            var hasSpecialChar = /[!@#$%^&*]/.test(password);

            if (!hasMinLength || !hasUppercase || !hasSpecialChar) {
                var errorMessage = "Error: Your password does not meet the requirements.\n\nPlease make sure it includes:\n";
                if (!hasMinLength) errorMessage += "- At least 8 characters\n";
                if (!hasUppercase) errorMessage += "- At least one uppercase letter\n";
                if (!hasSpecialChar) errorMessage += "- At least one special character (!@#$%^&*)\n";

                alert(errorMessage);
                return;
            }

            localStorage.setItem("budgetUserName", userName);
            window.location.href = "Main Page.html";
        });
    }

    // Show user's name on the main page
    var userNameDisplay = document.getElementById("user-name");
    if (userNameDisplay) {
        var savedName = localStorage.getItem("budgetUserName");
        if (savedName) {
            userNameDisplay.textContent = savedName;
        }
    }

    // Transaction form handler
    var form = document.getElementById("transaction-form");
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            var descInput = document.getElementById("description").value.trim();
            var amountInput = document.getElementById("amount").value;
            var typeInput = document.getElementById("type").value;
            var catInput = document.getElementById("category").value;
            var dateInput = document.getElementById("date").value;

            // Prevent empty input or script/SQL injection characters
            if (descInput === "") {
                alert("Please enter a transaction name!");
                return;
            }

            var badChars = /[<>;"']|--/;
            if (badChars.test(descInput)) {
                alert("Invalid characters detected! Please do not use <, >, ;, quotes, or --.");
                return;
            }

            // Make sure type and category match allowed options
            var validTypes = ["income", "expense"];
            var validCategories = ["Salary",
                                   "Business", 
                                   "Other income", 
                                   "Rent", 
                                   "Transportation",
                                   "Food & Dining", 
                                   "Groceries", 
                                   "Travel", 
                                   "Entertainment", 
                                   "Shopping", 
                                   "Other"
                                  ];

            if (validTypes.indexOf(typeInput) === -1 || validCategories.indexOf(catInput) === -1) {
                alert("Please select a valid type and category.");
                return;
            }

            var incomeCategories = ["Salary", "Business", "Other income"];

            var expenseCategories = ["Rent", "Transportation", "Food & Dining", "Groceries", "Travel", 
                                     "Entertainment", "Shopping", "Other"]; 

            if (typeInput === "income" && incomeCategories.indexOf(catInput) === -1) {
                alert("Please select an income category.");
                return;
            }

            if (typeInput === "expense" && expenseCategories.indexOf(catInput) === -1) {
               alert("Please select an expense category.");
               return;
            }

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

            document.getElementById("total-income").textContent = "$" + totalIncome.toFixed(2);
            document.getElementById("total-expenses").textContent = "$" + totalExpenses.toFixed(2);
            document.getElementById("remaining-balance").textContent = "$" + balance.toFixed(2);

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
    }
};

function showHistoryTable() {
    var tableBody = document.getElementById("history-list");
    tableBody.innerHTML = "";

    for (var i = 0; i < allTransactions.length; i++) {
        var t = allTransactions[i];

        var row = document.createElement("tr");

        // Using textContent instead of innerHTML so HTML/scripts cannot run (prevents XSS)
        var dateCell = document.createElement("td");
        dateCell.textContent = t.date;

        var descCell = document.createElement("td");
        descCell.textContent = t.description;

        var catCell = document.createElement("td");
        catCell.textContent = t.category;

        var typeCell = document.createElement("td");
        typeCell.textContent = t.type;

        var amountCell = document.createElement("td");
        if (t.type === "income") {
            amountCell.textContent = "+$" + t.amount.toFixed(2);
            amountCell.style.color = "green";
        } else {
            amountCell.textContent = "-$" + t.amount.toFixed(2);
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
