# ResyncLab

A browser simulator for one question: what happens to an encrypted sensor stream when packets go missing?

Small IoT devices often use a key that changes after every packet. That keeps old messages safe even if the device is captured later (forward secrecy). The catch is that sender and receiver have to stay in step. Over UDP, packets get lost, arrive late or get replayed, and one missing packet can leave the receiver stuck on the wrong key for good.

ResyncLab encrypts a fake sensor stream with Ascon (the NIST lightweight cipher), sends it through a noisy channel, and lets you watch four receivers try to keep up.

## The four receivers

| Lane | Idea | Trade-off |
| --- | --- | --- |
| L1 No recovery | Just step the key for each packet | One lost packet breaks everything after it |
| L2 Past-state cache | Keep the last 8 states and try them | Slow searches, gives up on long gaps |
| L3 Skipped keys | Store a key for every missing packet | Memory grows with every loss |
| L4 Seekable lane (ours) | Jump straight to any packet's key using its counter | Old epochs are erased, so very late packets are lost |

## What you can do

- Watch packets move from the sensor, through the channel, to the four receivers
- Run ready-made scenarios: clean stream, single drop, burst loss, reordering, replay attack, harsh channel
- Change loss rate, burst loss, disorder, speed and epoch length
- Click any packet to see its header, nonce, ciphertext, tag and what each receiver did with it
- Simulate a memory leak and see how many old packets each receiver exposes
- Compare live charts, rough hardware cost, and a loss-rate sweep, then export CSV or a one-page report

## Built with

- React
- Ascon-AEAD128 and Ascon-XOF128, written in plain JavaScript for this project
- Recharts for the live charts
- A canvas animation for the packet flow

## Running it

You need Node.js. Then:

```
cd frontend
npx yarn@1.22.22 install
npx yarn@1.22.22 start
```

It opens at http://localhost:3000. Everything runs in the browser, so there is no server or database to set up.

To make a production build, run `npx yarn@1.22.22 build`.

To run the tests (they check Ascon against known test vectors and try forged packets on the receivers), run this in PowerShell:

```
$env:CI = 'true'; npx yarn@1.22.22 test --watchAll=false
```

## Putting it online

It's a static site, so it works on Vercel. Import the repo and set:

| Setting | Value |
| --- | --- |
| Root directory | `frontend` |
| Framework preset | Create React App |
| Build command | `yarn build` |
| Output directory | `build` |

No environment variables are needed.

## Where things are

```
frontend/src/
  lib/ascon.js        Ascon-AEAD128 and Ascon-XOF128
  lib/sim.js          sender, channel and the four receivers
  lib/hardware.js     rough hardware cost estimates
  lib/sweep.js        batch runs over different loss rates
  components/resync/  the dashboard: controls, packet flow, scenarios, charts, report
  pages/Simulator.jsx the main page
```

## Team

Applied Cryptography project, Amrita School of Computing, Bengaluru.
Guide: Lavanya Penki.

- Manoj Srivatsav P
- Saran Jayakumar Palani
- Chandrakiran Kopparapu
- Dewang Choudhary

## Note

This is a student project for learning. The cycle counts and gate estimates come from a simple model, and the seekable-lane design has not been reviewed by cryptographers, so please don't use it to protect real data.
