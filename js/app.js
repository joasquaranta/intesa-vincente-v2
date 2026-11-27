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

    playlistList.innerHTML =
      "<div class='list-item'>Nessuna playlist salvata</div>";

    return;
  }

  playlistList.innerHTML = "";

  playlists.forEach(pl => {

    const item =
      document.createElement("div");

    item.className = "list-item";

    item.innerHTML = `
      <strong>📚 ${pl.name}</strong>
    `;

    playlistList.appendChild(item);

  });

}

savePlaylistBtn.addEventListener(
  "click",
  async () => {

    const name =
      playlistNameInput.value.trim();

    const words =
      playlistWordsInput.value
      .split("\n")
      .map(w => w.trim())
      .filter(Boolean);

    if (!name) {

      alert("Inserisci un nome");

      return;
    }

    if (!words.length) {

      alert("Inserisci almeno una parola");

      return;
    }

    savePlaylistBtn.disabled = true;
    savePlaylistBtn.textContent =
      "Salvataggio...";

    const result =
      await savePlaylist(
        name,
        words
      );

    if (result) {

      playlistNameInput.value = "";
      playlistWordsInput.value = "";

      await loadPlaylists();

      alert(
        "Playlist salvata ✅"
      );

    } else {

      alert(
        "Errore salvataggio"
      );
    }

    savePlaylistBtn.disabled = false;

    savePlaylistBtn.textContent =
      "Salva Playlist";
  }
);

loadPlaylists();
