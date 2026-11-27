// =======================
// PLAYERS
// =======================

const groupNameInput =
  document.getElementById("groupName");

const groupPlayersInput =
  document.getElementById("groupPlayers");

const saveGroupBtn =
  document.getElementById("saveGroupBtn");

const groupList =
  document.getElementById("groupList");

async function getGroups() {

  const { data, error } =
    await supabaseClient
      .from("groups_table")
      .select("*")
      .order("created_at", {
        ascending: false
      });

  if(error){

    console.error(error);

    return [];
  }

  return data;
}

async function createGroup(name){

  const { data, error } =
    await supabaseClient
      .from("groups_table")
      .insert([
        {
          name:name
        }
      ])
      .select()
      .single();

  if(error){

    console.error(error);

    return null;
  }

  return data;
}

async function createPlayer(
  groupId,
  playerName
){

  const { error } =
    await supabaseClient
      .from("players")
      .insert([
        {
          group_id:groupId,
          name:playerName
        }
      ]);

  if(error){

    console.error(error);
  }
}

async function saveGroup(){

  const name =
    groupNameInput.value.trim();

  const players =
    groupPlayersInput.value
      .split("\n")
      .map(p => p.trim())
      .filter(Boolean);

  if(!name){

    alert("Inserisci un nome gruppo");

    return;
  }

  if(players.length < 3){

    alert(
      "Servono almeno 3 giocatori"
    );

    return;
  }

  const group =
    await createGroup(name);

  if(!group){

    alert("Errore gruppo");

    return;
  }

  for(const player of players){

    await createPlayer(
      group.id,
      player
    );
  }

  groupNameInput.value = "";
  groupPlayersInput.value = "";

  await loadGroups();

  alert("Gruppo salvato ✅");
}

async function loadGroups(){

  groupList.innerHTML =
    "<div class='list-item'>Caricamento...</div>";

  const groups =
    await getGroups();

  if(!groups.length){

    groupList.innerHTML =
      "<div class='list-item'>Nessun gruppo</div>";

    return;
  }

  groupList.innerHTML = "";

  groups.forEach(group => {

    const div =
      document.createElement("div");

    div.className =
      "list-item";

    div.innerHTML = `
      <strong>👥 ${group.name}</strong>
    `;

    groupList.appendChild(div);

  });
}

saveGroupBtn.addEventListener(
  "click",
  saveGroup
);

loadGroups();
