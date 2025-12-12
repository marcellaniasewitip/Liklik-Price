// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // 1. Set host to 'localhost' instead of 'true' to ensure a stable host name.
    // Use '0.0.0.0' or 'true' only if you NEED external network access.
    host: 'localhost', 

    // 2. Set the port explicitly to ensure the HMR client script knows where to connect.
    port: 5173, 
    
    // 3. Explicitly define the HMR connection settings for robustness.
    // This often forces the client to use the correct hostname/port for WebSocket.
    hmr: {
        protocol: 'ws',
        host: 'localhost', // Ensure the HMR client connects to 'localhost'
        port: 5173,        // Ensure the HMR client connects on the correct port
    },
  }
});