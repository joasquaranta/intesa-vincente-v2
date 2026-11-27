// =======================
// INTESA VINCENTE V2
// APP CORE
// =======================

const playlistNameInput =
  document.getElementById("playlistName");

const playlistWordsInput =
  document.getElementById("playlistWords");

const savePlaylistBtn =
  document.getElementById("savePlaylistBtn");

const playlistList =
  document.getElementById("playlistList");

async function loadPlaylists() {

  playlistList.innerHTML =
    "<div class='list-item'>Caricamento...</div>";

  const playlists =
    await getPlaylists();

  if (!playlists.length) {

    playlistList
