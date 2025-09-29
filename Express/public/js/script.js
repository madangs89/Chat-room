const socket = io();

const params = new URLSearchParams(window.location.search);
const messageInput = document.querySelector(".messageInput");

const username = params.get("username");
const room = params.get("room");

socket.on("connect", () => {
  socket.emit("joinedUser", { username, room });
});

socket.on("onlineUsers", (data) => {
  const usersList = document.querySelector(".usersList");
  const you = data.findIndex((user) => user === username);
  const neArray = [data[you], ...data.filter((user) => user !== username)];
  usersList.innerHTML = neArray
    .map((user) => {
      return `  <h4
                            style="width: 100%; color: white; font-weight: 400; padding: 5px 10px; background-color: #5b6ee0; text-align: center; display: flex; align-items:center; justify-content:center; gap: 5px;">
                            ${user}
                            <div style="color: red; font-size: 12px;">
                                ${user === username ? "You" : ""}
                            </div>
                        </h4>`;
    })
    .join("");
});

const roomName = document.querySelector(".roomName");
roomName.textContent = `${room.toUpperCase()}`;
socket.on("message", (message) => {
  const messageWrapper = document.querySelector(".messsageShower");
  const newMessage = `  <div style="padding: 5px; display: flex; flex-direction: column; gap: 5px; margin-bottom: 10px;" class="singleMesage">
                    <div style="display: flex; align-items: center; gap: 5px;">
                        <h5 class="" style="font-weight: 400; color: #5b6ee0;">${message.username}</h5>
                        <h6 style="color: gray; font-size: 9px;">${message.time}</h6>
                    </div>
                    <div style="font-size: 14px; font-weight: 500;">
                      ${message.message}
                    </div>
                </div>`;

  messageWrapper.innerHTML += newMessage;
  messageWrapper.scrollTop = messageWrapper.scrollHeight;
});

const send = document.querySelector(".send");

function handler() {
  console.log(messageInput.value);
  socket.emit("sendMessage", messageInput.value);
  messageInput.value = "";
}
send.addEventListener("click", () => {
  handler();
});

window.addEventListener("keydown", () => {
  if (event.key === "Enter") {
    handler();
  }
});

const leave = document.querySelector(".leave");
leave.addEventListener("click", () => {
  console.log("leaving");

  window.location.href = "/";
});

let timer = null;

messageInput.addEventListener("input", () => {
  socket.emit("typing", { username, room });
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    socket.emit("stopTyping", { username, room });
  }, 500);
});

socket.on("typing", (data) => {
  const usersList = document.querySelector(".usersList");

  // Find that user's <h4> and append typing text
  const allUsers = usersList.querySelectorAll("h4");
  allUsers.forEach((el) => {
    if (el.textContent.includes(data)) {
      // Avoid adding "typing..." multiple times
      if (!el.innerHTML.includes("typing...")) {
        el.innerHTML += `<span style="margin-left: 5px; color: limegreen; font-size: 12px;">typing...</span>`;
      }
    }
    console.log(el);
  });
});

socket.on("stopTyping", (data) => {
  const usersList = document.querySelector(".usersList");

  const allUsers = usersList.querySelectorAll("h4");
  allUsers.forEach((el) => {
    if (el.textContent.includes(data)) {
      // Remove typing span if exists
      el.innerHTML = el.innerHTML.replace(/<span.*?>typing\.\.\.<\/span>/, "");
    }
  });
});
