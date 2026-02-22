# ESP32 Connection Troubleshooting Guide

## Current Configuration
- **Your Computer IP**: `10.21.244.34`
- **Server Port**: `3000`
- **Server URL**: `http://10.21.244.34:3000/data`
- **Arduino URL**: ✅ Correct in your code

## Step-by-Step Troubleshooting

### 1. Test if Server is Running Locally
Open your browser and visit:
```
http://localhost:3000
```
You should see a "Plant Monitoring Server" page.

### 2. Test if Server is Accessible on Network
Open your browser and visit:
```
http://10.21.244.34:3000
```
If this works locally but ESP32 can't connect, it's a firewall issue.

### 3. Test from ESP32's Perspective
On your phone (connected to the same WiFi as ESP32), open browser and visit:
```
http://10.21.244.34:3000/test
```
If this doesn't work, the problem is network/firewall related.

## Most Common Issues & Solutions

### Issue 1: Windows Firewall Blocking Port 3000
**Solution**: Add a firewall rule

**Option A - PowerShell (Run as Administrator):**
```powershell
New-NetFirewallRule -DisplayName "Node.js Server Port 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
```

**Option B - Windows Firewall GUI:**
1. Open Windows Defender Firewall
2. Click "Advanced settings"
3. Click "Inbound Rules" → "New Rule"
4. Select "Port" → Next
5. Select "TCP" and enter "3000" → Next
6. Select "Allow the connection" → Next
7. Check all profiles → Next
8. Name it "Node.js Port 3000" → Finish

**Option C - Temporarily Disable Firewall (for testing):**
```powershell
# Disable firewall temporarily
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled False

# Re-enable after testing
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True
```

### Issue 2: ESP32 on Different WiFi Network
**Check**: 
- ESP32 WiFi SSID: `Nothing Phone (2a)`
- Computer must be connected to the SAME WiFi

**Verify**:
- Computer WiFi: Check if you're on "Nothing Phone (2a)" hotspot
- ESP32 Serial Monitor: Should show "Connected to WiFi!" and print IP

### Issue 3: Antivirus/Security Software
Some antivirus programs block incoming connections:
- Temporarily disable antivirus
- Add Node.js to allowed programs
- Add exception for port 3000

### Issue 4: Wrong IP Address
Your IP might have changed. Run this to check:
```powershell
node check-network.js
```

### Issue 5: ESP32 HTTP Error Codes

Check Serial Monitor for error codes:

| Code | Meaning | Solution |
|------|---------|----------|
| -1 | Connection failed | Check IP address, ensure server is running |
| -2 | Send header failed | Check WiFi connection |
| -3 | Send payload failed | Check server endpoint |
| -11 | Read timeout | Server too slow or not responding |
| 400 | Bad request | Check JSON format |
| 404 | Not found | Wrong URL (check /data endpoint) |
| 500 | Server error | Check server logs |

## Quick Diagnostic Commands

### Check if Port 3000 is Open
```powershell
# Check if something is listening on port 3000
netstat -ano | findstr :3000
```

### Test POST Request from Command Line
```powershell
curl -X POST http://10.21.244.34:3000/data -H "Content-Type: application/json" -d "{\"temperature\":25,\"humidity\":60,\"light\":500,\"moisture\":45}"
```

### Monitor Server Logs
Watch your nodemon terminal - you should see:
```
📥 POST /data from ::ffff:10.21.xxx.xxx
✅ Data received from ESP32: {...}
```

## Verification Checklist

- [ ] Server running on port 3000 (check nodemon terminal)
- [ ] Can access http://localhost:3000 in browser
- [ ] Can access http://10.21.244.34:3000 in browser
- [ ] Windows Firewall rule added for port 3000
- [ ] ESP32 connected to same WiFi network
- [ ] ESP32 Serial Monitor shows "Connected to WiFi!"
- [ ] Arduino code has correct IP: `http://10.21.244.34:3000/data`
- [ ] Antivirus not blocking connections

## Test ESP32 Connection

Add this to your ESP32 loop before sending data:
```cpp
// Test simple GET request first
http.begin("http://10.21.244.34:3000/test");
int testResponse = http.GET();
Serial.print("Test connection code: ");
Serial.println(testResponse);
http.end();
```

## Still Not Working?

1. **Check your ESP32 Serial Monitor** - What error code do you see?
2. **Check your server terminal** - Do you see any incoming requests?
3. **Try pinging your computer from phone** - Can your phone reach 10.21.244.34?
4. **Check router settings** - Some routers have AP isolation that blocks device-to-device communication

## Success Indicators

✅ ESP32 Serial Monitor shows:
```
HTTP Response code: 200
{"message":"Data received successfully!"}
```

✅ Server terminal shows:
```
📥 POST /data from ::ffff:10.21.xxx.xxx
✅ Data received from ESP32: { temperature: 25, humidity: 60, ... }
```

✅ Frontend dashboard updates with real sensor values
