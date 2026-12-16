var DB_URL = "https://our-little-world-73316-default-rtdb.firebaseio.com";

function dbSave(path, data) {
  return fetch(DB_URL + "/" + path + ".json", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(function(r) { return r.json(); });
}

function dbGet(path) {
  return fetch(DB_URL + "/" + path + ".json")
    .then(function(r) { return r.json(); });
}