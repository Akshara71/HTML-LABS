// Async function using await
async function loadPlaces() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let data = await response.json();
    displayPlaces(data);
  } catch (error) {
    console.log("Error loading data");
  }
}

// DOM Manipulation
function displayPlaces(data) {
  let container = document.getElementById("places");
  container.innerHTML = "";

  data.slice(0, 6).forEach(place => {
    let div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h4>${place.name}</h4><p>${place.city}</p>`;
    container.appendChild(div);
  });
}

// Promise chaining example
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(data => console.log("Promise data loaded"))
  .catch(error => console.log("Promise error"));
