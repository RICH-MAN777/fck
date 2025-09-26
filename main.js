let counterapi = 'https://flagcdn.com/en/codes.json';
let div = document.querySelector('.app');
let searchInput = document.getElementById('searchInput');

let countryCards = []; 
async function renderdata() {
  try {
    const res = await fetch(counterapi);
    const data = await res.json();

    let codes = Object.keys(data);
    let names = Object.values(data);

    codes.forEach((code, index) => {
      let countryName = names[index];

      let card = document.createElement('div');
      card.className = "card";

      card.innerHTML = `
        <img src="https://flagcdn.com/w80/${code}.png" alt="${countryName}" />
        <h2>${countryName}</h2>
      `;

      div.append(card);
      countryCards.push(card); 
    });

  } catch (err) {
    console.error( err);
  }
}

function filterCountries() {
  let filter = searchInput.value.toLowerCase();
  countryCards.forEach(card => {
    let countryName = card.querySelector('h2').textContent.toLowerCase();
    card.style.display = countryName.includes(filter) ? "" : "none";
  });
}

renderdata();

searchInput.addEventListener("input", filterCountries);

