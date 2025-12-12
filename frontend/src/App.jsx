import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';

const socket = io(import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000');

export default function App(){
  const [devices, setDevices] = useState([]);

  useEffect(()=>{
    fetch((import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000') + '/api/devices')
      .then(r=>r.json())
      .then(setDevices)
      .catch(()=>setDevices([]));

    socket.on('device:state', ({ id, state })=>{
      setDevices(prev=> prev.map(d=> d._id === id ? { ...d, state } : d));
    });
    socket.on('device:created', device => setDevices(prev => [device, ...prev]));
    return ()=> socket.disconnect();
  },[]);

  const toggle = (d) => {
    const newState = { ...d.state, on: !d.state?.on };
    socket.emit('control:device', { id: d._id, newState });
    setDevices(prev=> prev.map(x=> x._id===d._id ? { ...x, state: newState } : x));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>AI Home Control Simulator (Frontend)</h2>
      <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
        {devices.map(d=>(
          <div key={d._id} style={{ border:'1px solid #ddd', padding:12, borderRadius:8, width:200 }}>
            <h4>{d.name}</h4>
            <p>Type: {d.type}</p>
            <p>On: {String(d.state?.on)}</p>
            <button onClick={()=>toggle(d)}>{d.state?.on ? 'Turn off' : 'Turn on'}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
