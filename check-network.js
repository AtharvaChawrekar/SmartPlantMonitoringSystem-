// Network diagnostic script
import os from 'os';

console.log('🔍 Network Diagnostics\n');

// Get all network interfaces
const networkInterfaces = os.networkInterfaces();

console.log('Available Network Interfaces:');
console.log('================================\n');

Object.keys(networkInterfaces).forEach((interfaceName) => {
  const interfaces = networkInterfaces[interfaceName];
  
  interfaces.forEach((iface) => {
    // Only show IPv4 addresses that are not internal
    if (iface.family === 'IPv4' && !iface.internal) {
      console.log(`Interface: ${interfaceName}`);
      console.log(`  IP Address: ${iface.address}`);
      console.log(`  Netmask: ${iface.netmask}`);
      console.log(`  MAC: ${iface.mac}`);
      console.log('');
      console.log(`✅ Use this in your Arduino code:`);
      console.log(`   const char *serverName = "http://${iface.address}:3000/data";`);
      console.log('');
    }
  });
});

console.log('================================');
console.log('\n💡 Tips:');
console.log('1. Make sure your ESP32 is on the SAME WiFi network');
console.log('2. Check Windows Firewall - it might be blocking port 3000');
console.log('3. Try disabling firewall temporarily to test');
console.log('4. Make sure no other application is using port 3000\n');
