import { io } from "socket.io-client";

const socket = io("https://skibblebackend.onrender.com");

export default socket;