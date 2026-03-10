let expenses = JSON.parse(localStorage.getItem("expenses")) || []

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses))
}

function renderExpenses() {
    const list = document.getElementById("expenseList")
    const totalElement = document.getElementById("total")
    const categorySummary = document.getElementById("categorySummary")

    list.innerHTML = ""
    categorySummary.innerHTML = ""

    let total = 0
    let categories = {}

    expenses.forEach((exp, index) => {
        total += Number(exp.amount)

        if (!categories[exp.category]) {
            categories[exp.category] = 0
        }
        categories[exp.category] += Number(exp.amount)

        const li = document.createElement("li")
        li.textContent = `${exp.description} - ₹${exp.amount} (${exp.category})`

        const delBtn = document.createElement("button")
        delBtn.textContent = "❌"
        delBtn.style.marginLeft = "10px"
        delBtn.onclick = () => {
            expenses.splice(index, 1)
            saveExpenses()
            renderExpenses()
        }

        li.appendChild(delBtn)
        list.appendChild(li)
    })

    totalElement.textContent = total

    for (let cat in categories) {
        const li = document.createElement("li")
        li.textContent = `${cat}: ₹${categories[cat]}`
        categorySummary.appendChild(li)
    }
}

document.getElementById("expenseForm").addEventListener("submit", function(e) {
    e.preventDefault()
    const description = document.getElementById("description").value
    const amount = document.getElementById("amount").value
    const category = document.getElementById("category").value

    expenses.push({ description, amount, category })
    saveExpenses()
    renderExpenses()
    this.reset()
})

document.getElementById("clearAll").addEventListener("click", function() {
    expenses = []
    saveExpenses()
    renderExpenses()
})

renderExpenses()