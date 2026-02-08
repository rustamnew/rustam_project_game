import { createServer } from 'http';
import { Server } from 'socket.io';
import { app } from './app';
import { registerDuelSockets } from './sockets/duel.sockets';
import { registerAuthSockets } from './sockets/auth.sockets';

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;

const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: '*', // для dev; для prod — фронтенд-домен
        methods: ['GET', 'POST']
    }
});

registerAuthSockets(io);   // авторизация
registerDuelSockets(io);   // дуэли (могут использовать user)

httpServer.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📡 Socket.IO ready`);
});