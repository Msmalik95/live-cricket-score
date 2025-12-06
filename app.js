const apiKey = "b9274fb8-deb2-4a77-b3ec-fea874ac59f4";
const url = `https://api.cricapi.com/v1/cricScore?apikey=${apiKey}`;
// const url = 'https://api.cricapi.com/v1/currentMatches?apikey=${apiKey}&offset=0';
async function loadScores() {
    const container = document.getElementById("score-container");
    container.innerHTML = "<p>Fetching live scores...</p>";

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data.data); // See actual API response

        if (!data || !data.data || data.data.length === 0) {
            container.innerHTML = "<p>No live matches right now.</p>";
            return;
        }

        container.innerHTML = "";

        data.data.forEach(match => {

            // Step 1: Try using direct API fields
            let team1Score = match.t1s;
            let team2Score = match.t2s;

            // Step 2: If they are empty, try to extract from status
            if (!team1Score || !team2Score) {
                const scorePattern = /([A-Z]+)\s(\d+\/\d+)/g;
                const foundScores = [...match.status.matchAll(scorePattern)];

                if (foundScores.length >= 1) team1Score = foundScores[0][2];
                if (foundScores.length >= 2) team2Score = foundScores[1][2];
            }

            // Step 3: Show match card
            container.innerHTML += `
                <div class="match">
                    <div class="team">${match.t1} vs ${match.t2}</div>
                    <div>Score: <b>${team1Score || "N/A"}</b> - <b>${team2Score || "N/A"}</b></div>
                    <div class="status">${match.status}</div>
                </div>
            `;
        });

    } catch (error) {
        container.innerHTML = "<p>Error fetching scores.</p>";
        console.error(error);
    }
}

// Load scores instantly + refresh every 30 seconds
loadScores();
setInterval(loadScores, 30000);
