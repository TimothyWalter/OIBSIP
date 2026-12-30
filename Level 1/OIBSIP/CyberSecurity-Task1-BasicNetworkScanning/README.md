# Task 1: Basic Network Scanning with Nmap

## Objective
Perform a network scan to identify open ports and services running on a local machine or virtual machine using Nmap, and document findings with security analysis.

## What Nmap Is
Nmap (Network Mapper) is an open-source network discovery and security auditing tool. It sends crafted packets to hosts and analyzes responses to determine which hosts are reachable, which ports are open, which services and versions are listening, and, in some cases, the operating system and device type. Nmap is widely used by system administrators for inventory and monitoring and by security professionals for authorized assessments.

## Why Network Scanning Matters
- **Asset visibility:** You cannot secure services you do not know are exposed.
- **Attack surface reduction:** Open ports may expose unnecessary or vulnerable services.
- **Verification:** Scanning confirms firewall rules and service configuration behave as intended.
- **Risk prioritization:** Service/version data helps determine whether exposed software needs patching or isolation.

## Ethics and Authorization
- Scan only machines you own or have explicit written permission to scan.
- Use a local virtual machine (VM) for this task. Do not scan external networks, production systems, or third-party infrastructure.
- Keep scan records private and share only with authorized stakeholders.
- Follow applicable laws, organizational policy, and the Nmap license/usage guidance.

## Environment (Local VM Only)
Recommended setup:
- Host: Windows/macOS/Linux with VirtualBox or VMware.
- Guest VM: Kali Linux (Nmap pre-installed) or Ubuntu.
- Network mode: Host-only or NAT with a local target VM you control.

Example target in this documentation: `192.168.56.101` (placeholder local VM IP). Replace with your own VM IP.

## Installation

### Kali Linux
Nmap is typically pre-installed. Verify:
```bash
nmap --version
```

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install -y nmap
nmap --version
```

### Windows
1. Download the official installer from https://nmap.org/download.html.
2. Install Nmap (and Npcap if prompted).
3. Verify in PowerShell:
```powershell
nmap --version
```

## Commands to Run (On Your Own VM)

### 1. Basic scan
Identifies common open ports using default scan behavior.
```bash
nmap 192.168.56.101
```

### 2. Service version scan
Probes open ports to identify service names and versions.
```bash
nmap -sV 192.168.56.101
```

### 3. OS detection scan
Attempts to fingerprint the operating system (requires appropriate privileges).
```bash
sudo nmap -O 192.168.56.101
```

Optional combined scan for documentation:
```bash
sudo nmap -sS -sV -O -oN nmap_scan_results.txt 192.168.56.101
```

## How to Capture Evidence
- Save terminal output to `nmap_scan_results.txt` (template provided in this folder).
- Take screenshots of each command's terminal output and place them in `screenshots/`.
- Suggested names:
  - `screenshots/01-nmap-basic.png`
  - `screenshots/02-nmap-service-version.png`
  - `screenshots/03-nmap-os-detection.png`

## Results and Analysis
See `nmap_scan_results.txt` for the structured result template. After running scans on your local VM, replace placeholder values with your actual observed output and complete the port analysis table.

## Common Port/Service Risk Notes (Reference)
| Port | Service | What it does | Potential security risk |
|---|---|---|---|
| 21/tcp | FTP | File transfer protocol | Credentials and data may be sent in cleartext; anonymous access misconfiguration; brute-force risk. |
| 22/tcp | SSH | Secure remote administration | Strong when hardened; weak passwords/keys, outdated versions, or exposed root login increase compromise risk. |
| 23/tcp | Telnet | Legacy remote terminal | No encryption; credentials/session can be intercepted. Should be disabled. |
| 53/tcp/udp | DNS | Name resolution | Misconfiguration can enable amplification, zone transfer leakage, or cache poisoning paths. |
| 80/tcp | HTTP | Unencrypted web traffic | No confidentiality/integrity; vulnerable web apps expose data and allow injection/XSS. |
| 443/tcp | HTTPS | Encrypted web traffic | Safer transport, but weak TLS config, expired certs, or vulnerable apps still pose risk. |
| 3306/tcp | MySQL | Database service | Should not be exposed broadly; weak auth or unpatched DB can lead to data breach. |
| 5432/tcp | PostgreSQL | Database service | Network exposure increases brute-force and exploitation risk if not restricted. |
| 8080/tcp | HTTP-alt | Alternate web/app port | Often dev/admin interfaces; may lack production hardening or authentication. |

## Deliverables in This Folder
- `README.md` - this documentation
- `nmap_scan_results.txt` - structured template for recorded scan results
- `screenshots/` - place your local VM screenshots here

## References
- Nmap Official Documentation: https://nmap.org/docs.html
- Nmap Reference Guide: https://nmap.org/book/man.html
- NIST SP 800-115 (Technical Guide to Information Security Testing and Assessment): https://csrc.nist.gov/publications/detail/sp/800-115/final
