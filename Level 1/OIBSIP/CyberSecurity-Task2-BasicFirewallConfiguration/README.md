# Task 2: Basic Firewall Configuration with UFW

## Objective
Set up and configure a basic firewall on a Linux system using UFW (Uncomplicated Firewall), applying rules to allow and deny specific types of traffic.

## What a Firewall Does
A firewall controls network traffic entering or leaving a system based on defined rules. It reduces attack surface by allowing only required services and blocking unwanted connections. Host-based firewalls like UFW protect an individual machine, while network firewalls protect whole network segments.

## Why These Rules Were Chosen
- **Allow SSH (22/tcp):** Preserves remote administrative access. Without this, enabling a firewall on a remote machine can lock you out.
- **Deny HTTP (80/tcp):** Blocks unencrypted web traffic. This is useful when the host should not serve HTTP or when only HTTPS should be allowed.
- **Allow HTTPS (443/tcp):** Permits encrypted web traffic for legitimate secure web services.
- **Deny a specific IP range (203.0.113.0/24):** Demonstrates blocking a known unwanted source range (example/test-net range used as placeholder). In real use, replace with an abusive or untrusted range from logs/threat intel.

## Prerequisites
- Linux system (Ubuntu or Kali Linux) in a local VM.
- sudo privileges.
- UFW installed.

## Installation
```bash
sudo apt update
sudo apt install -y ufw
```

Verify:
```bash
ufw version
```

## Configuration Commands (Run on Your Own Linux VM)

### 1. Check current status
```bash
sudo ufw status verbose
```

### 2. Set safe defaults (recommended)
```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
```

### 3. Allow SSH (port 22)
```bash
sudo ufw allow ssh
# equivalent: sudo ufw allow 22/tcp
```

### 4. Deny HTTP (port 80)
```bash
sudo ufw deny http
# equivalent: sudo ufw deny 80/tcp
```

### 5. Additional rules (2+)
Allow HTTPS:
```bash
sudo ufw allow https
# equivalent: sudo ufw allow 443/tcp
```

Deny a specific IP range (replace with your chosen range):
```bash
sudo ufw deny from 203.0.113.0/24
```

### 6. Enable UFW
```bash
sudo ufw enable
```

### 7. Verify active rules
```bash
sudo ufw status verbose
sudo ufw status numbered
```
Take a screenshot of this output and save as `screenshots/ufw-status-verbose.png`.

## Testing That Denied Traffic Is Blocked
Perform tests from another machine on the same local network/VM network.

### Test denied HTTP (port 80)
On the protected host, optionally start a temporary web listener for testing:
```bash
sudo python3 -m http.server 80
```
From another VM:
```bash
curl -v --max-time 5 http://<TARGET_IP>/
nc -vz -w 3 <TARGET_IP> 80
```
Expected result: connection fails/times out or is refused by firewall depending on rule behavior and service state. UFW log should show blocked packets when logging is enabled.

### Test allowed SSH (port 22)
```bash
ssh <user>@<TARGET_IP>
```
Expected result: connection allowed (if SSH service is running and credentials are valid).

### Test denied IP range rule
From a source within the denied range (or simulate with an appropriate test host), attempt:
```bash
ping -c 2 <TARGET_IP>
ssh <user>@<TARGET_IP>
```
Expected result: traffic from that source is denied.

### Enable logging for evidence
```bash
sudo ufw logging on
sudo tail -f /var/log/ufw.log
```
Take a screenshot/log excerpt showing blocked attempts.

## Runnable Script
`ufw_configuration.sh` applies the rules in sequence. Review it before running.

Run on your Linux VM:
```bash
chmod +x ufw_configuration.sh
sudo ./ufw_configuration.sh
```

## Files in This Folder
- `README.md` - documentation and testing steps
- `ufw_configuration.sh` - runnable UFW rule script
- `screenshots/` - place verification/test screenshots here

## Safety Notes
- Do not run firewall changes on production or remote systems without console access.
- Always allow SSH before enabling UFW on remote hosts.
- Use only local VMs for this exercise.

## References
- Ubuntu UFW Community Documentation: https://help.ubuntu.com/community/UFW
- UFW Manual: https://manpages.ubuntu.com/manpages/jammy/en/man8/ufw.8.html
- NIST SP 800-41 (Guidelines on Firewalls and Firewall Policy): https://csrc.nist.gov/publications/detail/sp/800-41/rev-1/final
