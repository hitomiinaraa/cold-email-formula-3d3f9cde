import { mkdirSync, writeFileSync } from "node:fs";
// A short note can still carry a clear invitation.

const formula = `Fill every {{...}}, pick one subject, delete this line.
SUBJECTS
1. {{Company}}: {{result}} in {{timeframe}}?
2. Saw {{trigger}} at {{Company}}
3. How is {{team}} handling {{pain}}?
4. How {{similar company}} got {{result}}

OPENER
Hi {{FirstName}}, saw {{trigger: launch, hire, expansion, post}} at {{Company}}. Teams at that point often say {{pain}} gets harder, not easier.

EMAIL
We help {{similar teams}} {{result}} in {{timeframe}}, without {{usual cost or effort}}. {{Proof: name + number, e.g. "Acme cut reporting from 6 hours to 40 minutes."}}
Reply "send" and I will share a 2-minute breakdown for {{Company}}, no call needed. Not relevant? Reply "no" and I will close the loop.
Thanks,
{{YourName}}, {{YourTitle}}

FOLLOW-UP (send 3-4 days later)
Hi {{FirstName}}, one thing I left out: {{new detail: feature, result, or example}}. Want the 2-minute breakdown for {{Company}}, or should I close the loop?
{{YourName}}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
