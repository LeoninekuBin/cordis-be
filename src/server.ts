import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { app } from './app';

const server = createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
    console.log('Client kết nối:', socket.id);
});

server.listen(3000, () => {
    console.log('http://localhost:3000');
});