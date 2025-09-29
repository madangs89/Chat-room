import express from "express";
import { createServer } from "http";
import path from "path";
import { cwd } from "process";
import { Server } from "socket.io";
const app = express();
const server = createServer(app);
const io = new Server(server);
app.use(express.static(path.join(cwd(), "public")));
function messageFormatter(username, message) {
  return {
    username,
    message,
    time: new Date().toLocaleTimeString(),
  };
}
app.get("/", (req, res) => {
  res.send("Hi");
});
let usersArra = [];
io.on("connection", (socket) => {
  socket.emit("message", messageFormatter("Bot", "Welcome To The Chat Room"));
  socket.on("joinedUser", ({ username, room }) => {
    usersArra.push({ username, room, socketId: socket.id });
    socket.join(room);
    io.to(room).emit(
      "onlineUsers",
      usersArra
        .filter((user) => user.room === room)
        .map((user) => user.username)
    );
    socket.broadcast
      .to(room)
      .emit("message", messageFormatter("Bot", `${username} Joined The Room`));
  });
  socket.on("sendMessage", (message) => {
    const user = usersArra.find((user) => user.socketId === socket.id);
    console.log(user);
    io.to(user.room).emit("message", messageFormatter(user.username, message));
  });
  socket.on("typing", ({ username, room }) => {
    socket.to(room).emit("typing", username);
  });
  socket.on("stopTyping", ({ username, room }) => {
    socket.to(room).emit("stopTyping", username);
  });
  socket.on("disconnect", () => {
    const user = usersArra.find((user) => user.socketId === socket.id);
    if (user) {
      usersArra = usersArra.filter((u) => u.socketId !== socket.id);
      io.to(user.room).emit(
        "onlineUsers",
        usersArra
          .filter((us) => us.room === user.room)
          .map((user) => user.username)
      );
      socket
        .to(user.room)
        .emit(
          "message",
          messageFormatter("Bot", `${user.username} Left The Room`)
        );
    }
  });
});
server.listen(5000, () => {
  console.log(`http://localhost:5000`);
});