export const topics=[
{id:'mirai',title:'Mirai Botnet Attack',img:'mirai-botnet',intro:'In 2016, Mirai malware took over IoT devices such as IP cameras, routers and DVRs, then used them for DDoS attacks, including the attack on Dyn DNS.',
 points:['Stages: scanning, credential attempts, infection, botnet formation, command and control, DDoS','Weaknesses: default credentials, exposed Telnet, weak authentication, poor configuration','CIA impact: availability is affected most'],defence:['Replace default passwords','Disable Telnet and unneeded remote access','Update firmware, use a firewall, monitor traffic']},
{id:'phishing',title:'Phishing & Social Engineering',img:'phishing-social-engineering',intro:'Phishing uses email, SMS, fake UPI requests and fake portals to trick students into revealing information or approving payments.',
 points:['Red flags: look-alike domains, urgency, odd attachments, short links','Levers: fear, urgency, curiosity, trust, greed','A UPI PIN is never needed to receive money'],defence:['Verify the sender and domain','Never share OTPs, passwords or UPI PINs','Report suspicious messages']},
{id:'cia',title:'CIA Triad: Smart Home IoT Hub',img:'cia-triad-smart-home',intro:'An ESP32 hub links sensors, camera, lock, lights, router, cloud and phone.',
 points:['Confidentiality: camera access, data interception','Integrity: command tampering, firmware manipulation','Availability: DDoS, power or network failure'],defence:['MFA, TLS, WPA2/WPA3, encrypted storage','Message authentication, secure boot, signed firmware','Filtering, rate limiting, UPS, local control']},
{id:'hygiene',title:'Campus Cyber Hygiene',img:'cyber-hygiene',intro:'An illustrative audit of everyday student devices and habits. It is not a real audit.',
 points:['Weak or reused passwords, MFA off','Excess app permissions, outdated software','Open Wi-Fi, unknown USB drives'],defence:['Password manager and MFA','Review permissions and update regularly','Use secured Wi-Fi and scan USB drives']},
{id:'law',title:'Cyber Crime & Indian Law',img:'indian-cyber-law',intro:'Delhi (South District) case reported on 21 September 2026: a complainant said he lost ₹6.57 lakh after an SMS with a fraudulent link. Police described an APK-based fraud and arrested three people. These are allegations, not findings of a court.',
 points:['The e-FIR cites BNS Section 318(4). The IT Act sections below are an academic overview, not reported charges','IT Act s.43: certain unauthorised acts on computer systems; s.66: those acts done dishonestly or fraudulently','s.66C: identity theft; s.66D: cheating by personation using a computer resource or communication device'],
 defence:['Call 1930 at once for financial cyber fraud and tell your bank','Report at cybercrime.gov.in and keep screenshots and transaction IDs','Educational information only, not legal advice. Checked 25 December 2026'],
 refs:['https://newsable.asianetnews.com/india/delhi-police-busts-apk-based-cyber-fraud-syndicate-3-arrested-articleshow-zxbe3gm','https://www.cybercrime.gov.in']}];
// [question, options, correct index, explanation, topic index]
export const quiz=[
['Which weakness did Mirai mainly exploit?',['Default credentials','Broken TLS','Stolen SIM cards'],0,'It tried common factory usernames and passwords.',0],
['Which CIA property does a DDoS mainly harm?',['Integrity','Availability','Confidentiality'],1,'Users cannot reach the service.',0],
['What is smishing?',['Phishing by SMS','Sniffing Wi-Fi','A firmware attack'],0,'SMS phishing.',1],
['When must you enter a UPI PIN?',['To receive money','To send money','To read a message'],1,'The PIN authorises payments from your account.',1],
['Signed firmware mainly protects…',['Integrity','Availability','Battery life'],0,'Altered firmware fails verification.',2],
['Which control helps during a power cut?',['TLS','UPS backup','MFA'],1,'Backup power keeps devices running.',2],
['What does MFA add?',['Another verification factor','Faster login','Disk space'],0,'A stolen password alone is not enough.',3],
['Safest action with an unknown USB drive?',['Open it to check','Do not plug it in','Copy its files'],1,'It may carry malware or act as a malicious device.',3],
['Which IT Act section covers identity theft?',['43','66C','66D'],1,'66C is identity theft.',4],
['National cybercrime helpline number?',['1930','1090','108'],0,'Call 1930 for financial cyber fraud.',4]];
