const API_BASE = "https://api.green-api.com";

function creds() {
  const id = document.getElementById("idInstance").value.trim();
  const token = document.getElementById("apiToken").value.trim();
  if (!id || !token) {
    showResponse({ error: "Fill in idInstance and apiTokenInstance" });
    return null;
  }
  return { id, token };
}

function showResponse(data) {
  document.getElementById("response").value = JSON.stringify(data, null, 2);
}

async function request(method, path, body) {
  const c = creds();
  if (!c) return;
  const url = `${API_BASE}/waInstance${c.id}/${path}/${c.token}`;
  try {
    const res = await fetch(url, {
      method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    showResponse(await res.json());
  } catch (e) {
    showResponse({ error: e.message });
  }
}

function getSettings() {
  request("GET", "getSettings");
}
function getStateInstance() {
  request("GET", "getStateInstance");
}

function sendMessage() {
  const chatId = document.getElementById("sm-chatId").value.trim();
  const message = document.getElementById("sm-message").value.trim();
  if (!chatId || !message)
    return showResponse({ error: "Fill in chatId and message" });
  request("POST", "sendMessage", { chatId, message });
}

function sendFileByUrl() {
  const chatId = document.getElementById("sf-chatId").value.trim();
  const urlFile = document.getElementById("sf-url").value.trim();
  const fileName = document.getElementById("sf-name").value.trim();
  const caption = document.getElementById("sf-caption").value.trim();
  if (!chatId || !urlFile || !fileName)
    return showResponse({ error: "Fill in chatId, urlFile and fileName" });
  const body = { chatId, urlFile, fileName };
  if (caption) body.caption = caption;
  request("POST", "sendFileByUrl", body);
}
