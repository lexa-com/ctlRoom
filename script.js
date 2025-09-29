const params = new URLSearchParams(window.location.search);
const type = params.get("type");

// Supabase API endpoints
const API_KEYS = {
  nba: "https://tvsrvorrlishtmksqrpj.supabase.co/rest/v1/nba?apikey=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR2c3J2b3JybGlzaHRta3NxcnBqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcxNDQ5NDIsImV4cCI6MjA3MjcyMDk0Mn0.AO6-BW0ohGoEedh5MO5FYRs3BHrnOj_LeQcPhfhd4co",
  nfl: "https://tvsrvorrlishtmksqrpj.supabase.co/rest/v1/nfl?apikey=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR2c3J2b3JybGlzaHRta3NxcnBqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcxNDQ5NDIsImV4cCI6MjA3MjcyMDk0Mn0.AO6-BW0ohGoEedh5MO5FYRs3BHrnOj_LeQcPhfhd4co"
};

async function loadGames() {
  const title = document.getElementById("title");
  const tbody = document.querySelector("#gamesTable tbody");

  if (!API_KEYS[type]) {
    title.textContent = `${type.toUpperCase()} data coming soon`;
    tbody.innerHTML = "";
    return;
  }

  title.textContent = `${type.toUpperCase()} Games`;

  try {
    const res = await fetch(API_KEYS[type]);
    const data = await res.json();

    // Sort by date descending
    data.sort((a, b) => new Date(b.date) - new Date(a.date));

    tbody.innerHTML = "";

    data.forEach(game => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${game.date}</td>
        <td>${game.home_team}</td>
        <td>${game.away_team}</td>
        <td>${game.home_team_score} - ${game.away_team_score}</td>
        <td>${game.winner}</td>
        <td><button onclick='editGame(${JSON.stringify(game)})'>Edit</button></td>
      `;
      tbody.appendChild(row);
    });
  } catch (error) {
    console.error(error);
    tbody.innerHTML = `<tr><td colspan="6">Failed to load data</td></tr>`;
  }
}

function editGame(game) {
  localStorage.setItem("selectedGame", JSON.stringify(game));
  localStorage.setItem("selectedLeague", type); // store league
  window.location.href = "edit.html";
}

if (window.location.pathname.endsWith("table.html")) {
  loadGames();
}
