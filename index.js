const homeScore = document.getElementById("home-score");
const guestScore = document.getElementById("guest-score");

function addScoreHome1() {
  let existingScore = Number(homeScore.textContent);
  homeScore.textContent = existingScore + 1;
}

function addScoreHome2() {
  let existingScore = Number(homeScore.textContent);
  homeScore.textContent = existingScore + 2;
}

function addScoreHome3() {
  let existingScore = Number(homeScore.textContent);
  homeScore.textContent = existingScore + 3;
}

function addScoreGuest1() {
  let existingScore = Number(guestScore.textContent);
  guestScore.textContent = existingScore + 1;
}

function addScoreGuest2() {
  let existingScore = Number(guestScore.textContent);
  guestScore.textContent = existingScore + 2;
}

function addScoreGuest3() {
  let existingScore = Number(guestScore.textContent);
  guestScore.textContent = existingScore + 3;
}
