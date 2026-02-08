import { Server, Socket } from 'socket.io';
import { AuthService } from '../services/AuthService';

const authService = new AuthService();

export function registerAuthSockets(io: Server) {
    io.use((socket: Socket, next) => {
        const token = socket.handshake.auth?.token;
        if (!token) return next(); // аноним — OK

        const userId = authService.verifyToken(token);
        if (!userId) return next(new Error('Invalid token'));

        const user = authService.getUserById(userId);
        if (!user) return next(new Error('User not found'));

        socket.data.user = user;
        next();
    });
}