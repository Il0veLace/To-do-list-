let history =    JSON.parse(
    localStorage.getItem("taskHistory")
) ||  [];

const historyList = document.getElementById("historia-lista");
const emptyMessage = document.getElementById("tyhja-viesti");

function displayHistory() {
  historyList.innerHTML = "";

  emptyMessage.hidden = history.length !== 0;

  history.slice().reverse().forEach((event) => {
    const row = document.createElement("tr");

    const dateCell = document.createElement("td");
    dateCell.textContent = event.date;

    const actionCell = document.createElement("td");
    actionCell.textContent = event.action + " tehtävä: " + event.task;

    row.appendChild(dateCell);
    row.appendChild(actionCell);

    historyList.appendChild(row);
  });
}

displayHistory();

const clearButton = document.getElementById("clear-history");

function clearHistory() {
  const confirmed = confirm(
    "Haluatko varmasti tyhjentää historian?"
  );

  if (!confirmed) return;

  history = [];

  localStorage.removeItem("taskHistory");

  displayHistory();
}

clearButton.addEventListener("click", clearHistory);