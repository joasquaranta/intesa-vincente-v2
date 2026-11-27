// =========================
// INTESA VINCENTE V2
// SUPABASE CONNECTION
// =========================
const client = window.supabase.createClient(
  "https://ffzsztersvbmprfsinxa.supabase.co",
  "sb_publishable_GD9EmKZvaVxXkoNVpMawWw_hfZrA67B"
);

console.log("CLIENTE CREATO", client);

const supabaseClient =
  window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

console.log("✅ Supabase connesso");

async function testConnection() {

  try {

    const { data, error } =
      await supabaseClient
      .from("playlists")
      .select("*")
      .limit(1);

    if (error) {
      console.error(error);
      return false;
    }

    console.log(
      "✅ Database raggiungibile"
    );

    return true;

  } catch (err) {

    console.error(
      "❌ Errore connessione",
      err
    );

    return false;
  }
}

async function getPlaylists() {

  const { data, error } =
    await supabaseClient
    .from("playlists")
    .select("*")
    .order("created_at", {
      ascending: false
    });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

async function createPlaylist(name) {

  const { data, error } =
    await supabaseClient
    .from("playlists")
    .insert([
      {
        name: name
      }
    ])
    .select()
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}

async function createWord(
  playlistId,
  word
) {

  const { error } =
    await supabaseClient
    .from("words")
    .insert([
      {
        playlist_id: playlistId,
        word: word
      }
    ]);

  if (error) {
    console.error(error);
  }
}

async function getWords(
  playlistId
) {

  const { data, error } =
    await supabaseClient
    .from("words")
    .select("*")
    .eq(
      "playlist_id",
      playlistId
    );

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

async function savePlaylist(
  playlistName,
  wordsArray
) {

  const playlist =
    await createPlaylist(
      playlistName
    );

  if (!playlist) {
    return false;
  }

  for (const word of wordsArray) {

    await createWord(
      playlist.id,
      word
    );
  }

  return true;
}

testConnection();
