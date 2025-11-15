import { Conversation } from "@elevenlabs/client";

let session = null;

const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const connectionStatus = document.getElementById("connectionStatus");
const agentStatus = document.getElementById("agentStatus");

async function start() {
  try {
    await navigator.mediaDevices.getUserMedia({ audio: true });

    connectionStatus.textContent = "підключення...";

    session = await Conversation.startSession({
      agentId: "agent_4101ka0xwk9afh68cpzhqyxjj1nv",
      connectionType: "webrtc",

      onConnect: () => {
        connectionStatus.textContent = "підключено";
        startButton.disabled = true;
        stopButton.disabled = false;
      },

      onDisconnect: () => {
        connectionStatus.textContent = "вимкнено";
        startButton.disabled = false;
        stopButton.disabled = true;
      },

      onError: () => {
        connectionStatus.textContent = "помилка";
      },

      onAgentResponse: () => {
        agentStatus.textContent = "говорить";
      },

      onUserResponse: () => {
        agentStatus.textContent = "слухає";
      },

      onIdle: () => {
        agentStatus.textContent = "очікує";
      }
    });

  } catch (err) {
    connectionStatus.textContent = "доступ заблоковано";
  }
}


function stop() {
  if (session) {
    conversation.endSession();
    session = null;
  }
  connectionStatus.textContent = "вимкнено";
  agentStatus.textContent = "очікує";
  startButton.disabled = false;
  stopButton.disabled = true;
}

startButton.addEventListener("click", start);
stopButton.addEventListener("click", stop);
