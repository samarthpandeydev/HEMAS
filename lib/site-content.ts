export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; text: string }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  iso: string;
  read: string;
  tag: string;
  cover: string;
  coverLabel?: string;
  blocks: Block[];
};

export type Doc = {
  slug: string;
  title: string;
  summary: string;
  blocks: Block[];
};

export const nav = [
  { href: "/", label: "Index" },
  { href: "/blog", label: "Blog" },
  { href: "/docs", label: "Docs" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const photos = [
  "/media/tile-hinge.jpg",
  "/media/tile-screws.jpg",
  "/media/tile-linen.jpg",
  "/media/tile-cable.jpg",
  "/media/tile-plates.jpg",
  "/media/tile-cell.jpg",
  "/media/tile-fleet.jpg",
  "/media/tile-wipe.jpg",
  "/media/tile-pour.jpg",
  "/media/tile-workshop.jpg",
];

export const posts: Post[] = [
  {
    slug: "smriti-context-that-survives",
    title: "SMRITI / Context That Survives the Shift",
    excerpt:
      "A humanoid can learn a station in a minute and lose it at the next power cycle. SMRITI keeps the episode, the place, and the outcome so the next body starts in the middle of a life, not at zero.",
    date: "November 12, 2026",
    iso: "2026-11-12",
    read: "14 min read",
    tag: "Research",
    cover: "/media/cover-saffron.jpg",
    coverLabel: "SMRITI",
    blocks: [
      {
        type: "p",
        text: "Humanoid robots are getting hands that can fold cloth, seat a hinge, and pour a glass. They are still amnesiacs. A policy that performs a task at 4:10 p.m. often meets the same bench at 4:12 p.m. as if the first attempt never happened. The cloth is already folded. The hinge is already seated. The robot does not know.",
      },
      {
        type: "p",
        text: "Chaitanya Robotics builds the memory and context infrastructure underneath those bodies. SMRITI is the runtime. It records embodied episodes, compresses them into traces a later policy can read, and serves a context packet at the moment of action. The packet is small enough to sit beside a control loop and specific enough to change what the robot does next.",
      },
      {
        type: "h2",
        text: "Twelve seconds is enough to start",
      },
      {
        type: "p",
        text: "On a bench task we call Hinge Seat, a single demonstration of about twelve seconds is enough for SMRITI to open an episode: which body, which fixture, which grasp failed, which grasp held. The policy can reread that episode on the next attempt without a gradient step. When the team does want to adapt, one to ten updates on a few minutes of traces is usually the whole finetune. The pretraining is the large part. The shift on the floor is the small part.",
      },
      {
        type: "p",
        text: "This is a different claim from “the model is generally capable.” Capability without memory still resets. A robot that cannot say what it just did will restack plates that are already stacked, re-thread a cable that is already home, and apologize to a room that has moved on.",
      },
      {
        type: "h2",
        text: "What is actually stored",
      },
      {
        type: "p",
        text: "An episode is a bounded stretch of embodied time. It has a body profile, a place, a task hint, and a set of traces. A trace is not a raw video dump. It is a timed record of observation, action, contact, and outcome, plus a pointer back to the frames if a later job needs them. Most decisions never reopen the frames. They read the trace.",
      },
      {
        type: "ul",
        items: [
          "Place: a stable name for the work cell, not a coordinate that dies when the robot is moved.",
          "Body: which humanoid, which hands, which sensors were live.",
          "Contact: what was touched, with what force class, and whether it slipped.",
          "Outcome: finished, abandoned, interrupted, or handed to a person.",
          "People: who was in the cell, stored as roles, not as a face archive.",
        ],
      },
      {
        type: "h2",
        text: "Context is a packet, not a prompt essay",
      },
      {
        type: "p",
        text: "At decision time the body asks for context. SMRITI returns a packet: the open episode, the last few relevant traces, constraints from the place, and anything the fleet has already learned about this fixture. The packet has a budget. If it does not fit, older traces collapse into a summary line instead of being dropped in silence. The robot can tell the difference between “we have not done this” and “we did this, and the detail was compressed.”",
      },
      {
        type: "note",
        text: "SMRITI is in limited access for humanoid teams. The interface in the docs is the one those teams are integrating against.",
      },
      {
        type: "p",
        text: "Memory is not a transcript of the day. It is the smallest durable state that lets a machine continue a life. That is the whole product.",
      },
    ],
  },
  {
    slug: "one-memory-many-bodies",
    title: "One Memory, Many Bodies",
    excerpt:
      "Hands change. Platforms change. A fleet should not forget a task because Tuesday’s humanoid had a different gripper than Monday’s. SMRITI separates what happened from the body that happened to do it.",
    date: "October 2, 2026",
    iso: "2026-10-02",
    read: "9 min read",
    tag: "Research",
    cover: "/media/cover-effectors.jpg",
    blocks: [
      {
        type: "p",
        text: "A humanoid is a body with a biography. The biography should not be welded to one pair of hands. Floors swap end effectors. A two-finger jaw, a soft hand, and a suction cup can all close the same box if the memory of the box is written in the world’s terms and only later bound to a body.",
      },
      {
        type: "h2",
        text: "Embodiment is a profile, not an identity",
      },
      {
        type: "p",
        text: "Every body that writes to SMRITI publishes a profile: limb layout, sensor set, gripper class, reach, and the names it uses for its own joints. Traces store contacts and outcomes in a shared vocabulary, and keep the raw joint stream beside them for the body that recorded it. A second body can read the shared layer immediately. It reads the joint stream only if its profile says the mapping is honest.",
      },
      {
        type: "p",
        text: "When the mapping is not honest, we do not pretend. The context packet marks the trace as foreign and includes the translation we do trust: object, place, order of operations, failure mode. That is often enough. A new hand does not need Monday’s encoder ticks to know the linen was folded left over right and the corner slipped once.",
      },
      {
        type: "h2",
        text: "The fleet is a library with provenance",
      },
      {
        type: "p",
        text: "Shared memory without provenance becomes folklore. Every trace carries the body id, the profile hash, and whether a person corrected the outcome. Downstream policies can prefer traces from similar hands, or accept any trace that has been confirmed. Teams set that preference per task. Packing screws can be liberal. Seating a medical fixture should be strict.",
      },
      {
        type: "ul",
        items: [
          "Same body, next shift: full fidelity, including joint streams.",
          "Same hand class, different body: shared layer plus contact timing.",
          "Different hands: outcome, order, and failure only, unless a mapping has been certified.",
        ],
      },
      {
        type: "p",
        text: "The point of a fleet is that the second robot is older than its hardware. SMRITI is how that age is stored.",
      },
    ],
  },
  {
    slug: "episodes-are-a-life",
    title: "Episodes Are the Unit of a Robot’s Life",
    excerpt:
      "A log of frames is not a life. An episode has a beginning, a place, a reason it ended, and a way to be found again tomorrow.",
    date: "August 18, 2026",
    iso: "2026-08-18",
    read: "7 min read",
    tag: "Product",
    cover: "/media/tile-fleet.jpg",
    blocks: [
      {
        type: "p",
        text: "We tried, early, to treat memory as an endless embedding of whatever the cameras saw. Retrieval was impressive in a demo and useless on a Tuesday. The robot could find a picture of a cup. It could not say whether the cup was already full, who asked for it, or why the last pour was stopped.",
      },
      {
        type: "h2",
        text: "Boundaries are the product",
      },
      {
        type: "p",
        text: "An episode opens when a task is named, a person addresses the body, or the place changes in a way the profile calls significant. It closes when the outcome is written: done, failed, handed off, or abandoned. Anything that does not fit stays in a scratch buffer and expires. Scratch is not memory. This rule sounds strict until you watch a robot drown in its own afternoon.",
      },
      {
        type: "p",
        text: "Inside the episode, traces are ordered. Order is the part video archives throw away. “The plate was wiped” and “the plate was wiped after the pour, because the pour ran wide” are different instructions to the next body.",
      },
      {
        type: "h2",
        text: "Finding yesterday",
      },
      {
        type: "p",
        text: "Retrieval is keyed by place, task, object, body class, and recency. Teams can pin an episode to a fixture so every body that docks there receives it in the first context packet, before any search. Pinned memory is how a cell keeps its manners: where the cloth lives, which drawer sticks, who wants to be asked before a pour.",
      },
      {
        type: "note",
        text: "Episode boundaries are documented in Episodes and traces. The defaults are conservative. You can open and close them yourself if your scheduler already knows the task.",
      },
    ],
  },
  {
    slug: "what-humanoids-forget",
    title: "What Humanoids Forget Between Tasks",
    excerpt:
      "The gap between a good policy and a useful teammate is mostly state that nobody wrote down. Here is the list we keep, and the list we refuse to keep.",
    date: "June 4, 2026",
    iso: "2026-06-04",
    read: "6 min read",
    tag: "Company",
    cover: "/media/tile-workshop.jpg",
    blocks: [
      {
        type: "p",
        text: "Walk a humanoid lab at the end of the day and the work is visible. The memory of the work is not. Whiteboards disagree with the robots. A new hire learns the sticky drawer by being told. The machine beside them learns it by failing, then forgets it when the process restarts.",
      },
      {
        type: "h2",
        text: "We keep",
      },
      {
        type: "ul",
        items: [
          "Task episodes and their outcomes.",
          "Place notes that more than one body has confirmed.",
          "Corrections a person made, attributed to a role.",
          "Which hand class succeeded, and which slipped.",
          "Compressed summaries of episodes that aged out of the hot set.",
        ],
      },
      {
        type: "h2",
        text: "We do not keep",
      },
      {
        type: "ul",
        items: [
          "A face archive of everyone who walked through the cell.",
          "Audio of the room beyond the commands addressed to the body.",
          "Traces a team has marked confidential to another tenant.",
          "Scratch observations that never closed into an episode.",
        ],
      },
      {
        type: "p",
        text: "Forgetting is a feature with a design. SMRITI’s retention rules are in the docs because a memory system that cannot explain a deletion is just a drive that fills up.",
      },
      {
        type: "p",
        text: "Chaitanya exists to make that layer shared infrastructure, the way fleets already share power and network. Bodies will keep changing. The life they accumulate should not.",
      },
    ],
  },
];

export const docs: Doc[] = [
  {
    slug: "overview",
    title: "Overview",
    summary: "What SMRITI is, and the three objects you will use.",
    blocks: [
      {
        type: "p",
        text: "SMRITI is the memory and context runtime from Chaitanya Robotics. A humanoid writes episodes as it works. At decision time it reads a context packet: a bounded slice of what this body, this place, and this fleet already know.",
      },
      {
        type: "p",
        text: "You do not send us your policy weights. You send traces, and you ask for context. The control loop stays yours.",
      },
      {
        type: "h2",
        text: "Three objects",
      },
      {
        type: "ul",
        items: [
          "Body — a humanoid plus the profile of its hands, sensors, and joint names.",
          "Episode — a bounded stretch of work, with traces and an outcome.",
          "Context packet — the read model a policy consumes before it acts.",
        ],
      },
      {
        type: "h2",
        text: "A loop",
      },
      {
        type: "code",
        text: `open episode\n  write traces while the body acts\n  close episode with an outcome\nask for context on the next decision\nact with the packet in scope`,
      },
      {
        type: "p",
        text: "If you only read one other page, read Memory model. If you want something running, read Quickstart.",
      },
    ],
  },
  {
    slug: "memory-model",
    title: "Memory model",
    summary: "How traces, summaries, and pins fit together.",
    blocks: [
      {
        type: "p",
        text: "SMRITI stores three temperatures of memory. Hot traces are the newest, fully detailed records inside open and recent episodes. Warm memory is the searchable set of closed episodes. Cold memory is a summary line plus pointers, kept so a robot can admit that something happened without paying to reread it.",
      },
      {
        type: "h2",
        text: "Identity",
      },
      {
        type: "p",
        text: "Every object has an id with a prefix: body_, ep_, tr_, ctx_. Ids are opaque. Do not parse them. Place names and task hints are yours; we store them as you send them, after trimming whitespace.",
      },
      {
        type: "h2",
        text: "Pins",
      },
      {
        type: "p",
        text: "A pin attaches an episode or a note to a place. Pinned items are included in every context packet for that place until you unpin them or they expire. Use pins for manners of a cell: which drawer sticks, where the cloth is kept, a safety note a person confirmed. Do not pin raw video.",
      },
      {
        type: "h2",
        text: "Conflicts",
      },
      {
        type: "p",
        text: "If two bodies report different outcomes for the same fixture in overlapping time, both traces remain and the packet flags the disagreement. We do not silently average a success and a failure.",
      },
    ],
  },
  {
    slug: "episodes",
    title: "Episodes and traces",
    summary: "Opening work, writing what happened, closing it.",
    blocks: [
      {
        type: "p",
        text: "Create an episode when a task starts. Pass the body, the place, and an optional task hint. The response includes the episode id and the current context packet, so the first action of a task is already informed.",
      },
      {
        type: "code",
        text: `POST /v1/episodes
{
  "body": "body_7f3a",
  "place": "cell-linen-2",
  "task": "fold-cloth",
  "hint": "guest towel, left over right"
}`,
      },
      {
        type: "h2",
        text: "Traces",
      },
      {
        type: "p",
        text: "Append traces while the episode is open. A trace needs a time, a kind, and a payload small enough to index. Kinds we understand today: observe, act, contact, correct, outcome. Unknown kinds are stored and returned, but they do not affect retrieval.",
      },
      {
        type: "code",
        text: `POST /v1/episodes/ep_18c2/traces
{
  "t": "2026-11-12T09:14:02.331Z",
  "kind": "contact",
  "payload": {
    "object": "towel",
    "gripper": "soft-hand",
    "result": "slip",
    "note": "corner escaped on the first pinch"
  }
}`,
      },
      {
        type: "h2",
        text: "Closing",
      },
      {
        type: "p",
        text: "Close with an outcome: done, failed, handoff, or abandoned. A closed episode can still receive a correction trace for a short window, default one hour, so a person can fix a wrong label. After the window, write a new episode that references the old one.",
      },
      {
        type: "note",
        text: "Scratch observations that never join an episode expire. If a camera stream matters, attach it to a trace as a pointer your own store can resolve. SMRITI does not become your video archive unless you ask for that deployment.",
      },
    ],
  },
  {
    slug: "context",
    title: "Context packets",
    summary: "What a body receives before it acts.",
    blocks: [
      {
        type: "p",
        text: "Ask for context when a decision needs memory. Pass the body, the place, and the task you believe you are in. The packet comes back with a byte budget you set. Default budget is 8 KB of structured fields, which is enough for pins, the open episode, and a handful of traces.",
      },
      {
        type: "code",
        text: `GET /v1/context?body=body_7f3a&place=cell-linen-2&task=fold-cloth&budget=8192

{
  "id": "ctx_90ab",
  "place": "cell-linen-2",
  "pins": [
    { "note": "cloth stack is on the left rail" }
  ],
  "open_episode": null,
  "traces": [
    { "kind": "contact", "result": "slip", "age_s": 140 }
  ],
  "compressed": [
    { "episode": "ep_17aa", "summary": "folded 40 guest towels, two slips" }
  ],
  "disagreements": []
}`,
      },
      {
        type: "h2",
        text: "How to use a packet",
      },
      {
        type: "ul",
        items: [
          "Read pins before any search you do yourself.",
          "If open_episode is set, you are continuing, not starting.",
          "Treat disagreements as a reason to slow down or ask.",
          "Compressed lines are true but not detailed. Do not invent the detail.",
        ],
      },
      {
        type: "p",
        text: "Packets are immutable. If the world moves, ask again. Do not cache a packet across a contact event.",
      },
    ],
  },
  {
    slug: "quickstart",
    title: "Quickstart",
    summary: "A minimal client in a few calls.",
    blocks: [
      {
        type: "p",
        text: "Create a key in the waitlist onboarding note we send you, or use a local dev key if you are running the appliance. Send it as a bearer token. All examples assume the base URL https://api.chaitanya.example.",
      },
      {
        type: "code",
        text: `export CHAITANYA_KEY=sk_live_replace_me
export CHAITANYA_URL=https://api.chaitanya.example

curl -s $CHAITANYA_URL/v1/bodies \\
  -H "Authorization: Bearer $CHAITANYA_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "hall-03",
    "profile": { "gripper": "soft-hand", "reach_m": 0.85 }
  }'`,
      },
      {
        type: "p",
        text: "Register the body once. Then open an episode, append a trace, close it, and read context back. That is the whole integration for a single station.",
      },
      {
        type: "code",
        text: `import os, requests
base = os.environ["CHAITANYA_URL"]
h = {"Authorization": f"Bearer {os.environ['CHAITANYA_KEY']}"}

ep = requests.post(f"{base}/v1/episodes", headers=h, json={
    "body": "body_7f3a",
    "place": "cell-linen-2",
    "task": "fold-cloth",
}).json()

requests.post(f"{base}/v1/episodes/{ep['id']}/traces", headers=h, json={
    "t": "2026-11-12T09:14:02.331Z",
    "kind": "outcome",
    "payload": {"result": "done"},
})

requests.post(f"{base}/v1/episodes/{ep['id']}/close", headers=h, json={
    "outcome": "done",
})

packet = requests.get(f"{base}/v1/context", headers=h, params={
    "body": "body_7f3a",
    "place": "cell-linen-2",
    "task": "fold-cloth",
}).json()
print(packet["compressed"])`,
      },
      {
        type: "note",
        text: "The host above is a placeholder. Limited-access teams receive a real base URL with the key. Do not point a robot at a host you have not been given.",
      },
    ],
  },
  {
    slug: "bodies",
    title: "Bodies",
    summary: "Profiles, hands, and what transfers.",
    blocks: [
      {
        type: "p",
        text: "A body profile is the contract between a humanoid and the shared layer. Keep it honest. If you change the gripper, publish a new profile rather than editing history. Old traces stay bound to the profile that wrote them.",
      },
      {
        type: "h2",
        text: "Fields that matter",
      },
      {
        type: "ul",
        items: [
          "gripper — a class name your fleet agrees on. Examples: parallel-jaw, soft-hand, suction.",
          "sensors — which modalities were recording: rgb, depth, tactile, audio-commands.",
          "reach_m — a single number we use only as a filter, not as kinematics.",
          "joint_names — optional. Required if you want joint streams stored for replay on the same body.",
        ],
      },
      {
        type: "p",
        text: "Transfer rules live in the research note One Memory, Many Bodies. The runtime enforces the conservative default: different gripper classes receive outcomes and order, not joint streams.",
      },
    ],
  },
  {
    slug: "retention",
    title: "Retention",
    summary: "What ages out, and how a deletion works.",
    blocks: [
      {
        type: "p",
        text: "Hot traces stay at full detail for 14 days unless your contract says otherwise. Warm episodes stay searchable for 18 months. After that, the episode collapses to a summary line, the detailed traces delete, and the summary records the deletion time. Pins last until you remove them, and they are exempt from collapse.",
      },
      {
        type: "h2",
        text: "Delete",
      },
      {
        type: "p",
        text: "You can delete an episode, a body, or a whole place. Deletion removes traces, summaries, and pins that point only at the deleted object. A context packet served after the delete will not mention it. Packets already in a robot’s memory are your problem to drop; ask again.",
      },
      {
        type: "code",
        text: `DELETE /v1/episodes/ep_18c2
DELETE /v1/places/cell-linen-2/memory`,
      },
      {
        type: "p",
        text: "We do not keep a face archive, and we do not retain room audio that was not sent as a command trace. If a payload you sent contains something you should not have stored, delete the episode. Backups expire on the same retention clock, plus seven days.",
      },
      {
        type: "note",
        text: "Retention numbers above are the defaults for the hosted limited-access tier. An on-prem appliance follows the policy file on the box.",
      },
    ],
  },
];

export const jobs = [
  {
    id: "memory-systems",
    title: "Memory systems engineer",
    team: "Runtime",
    loc: "Bengaluru / remote",
    summary:
      "Build the path from a trace write to a context packet that a control loop can trust. Storage, retrieval, and the budgets in between.",
  },
  {
    id: "embodied-research",
    title: "Embodied memory researcher",
    team: "Research",
    loc: "Bengaluru",
    summary:
      "Study what a humanoid actually needs to remember across a shift. Design episode boundaries with people who run real cells.",
  },
  {
    id: "fleet-product",
    title: "Fleet product engineer",
    team: "Product",
    loc: "Remote",
    summary:
      "Turn SMRITI into something a robotics team can adopt in a week. SDKs, fixtures, and the sharp edges of on-prem installs.",
  },
  {
    id: "hardware-liaison",
    title: "Body liaison",
    team: "Embodiment",
    loc: "Bengaluru",
    summary:
      "Sit with humanoid teams and write profiles that transfer. Hands, sensors, and the cases where memory should refuse to pretend.",
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getDoc(slug: string) {
  return docs.find((doc) => doc.slug === slug);
}
