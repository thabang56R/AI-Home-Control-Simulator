import { Server } from 'socket.io';
let io;
export function initSockets(server) {
  io = new Server(server, { cors: { origin: '*' }});
  io.on('connection', socket => {
    console.log('Socket connected', socket.id);
    socket.on('control:device', payload => {
      // payload: { id, newState }
      io.emit('device:state', { id: payload.id, state: payload.newState });
    });
    socket.on('disconnect', ()=>console.log('socket disconnected', socket.id));
  });
}
export function getIO(){ return io; }
export { io as __io__ }; // for compatibility
