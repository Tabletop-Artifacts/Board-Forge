var Cg = Object.defineProperty;
var Eg = (c, f, d) => f in c ? Cg(c, f, { enumerable: !0, configurable: !0, writable: !0, value: d }) : c[f] = d;
var ye = (c, f, d) => Eg(c, typeof f != "symbol" ? f + "" : f, d);
const ob = [
  // Fantasy & Dark Occult (12)
  "parchment",
  "brass-alchemy",
  "arcane-stone",
  "obsidian-vault",
  "tavern-wood",
  "specimen",
  "wanted",
  "blueprint",
  "bestiary",
  "tablet",
  "pamphlet",
  "ledger",
  // Sci-Fi & Cyberpunk (12)
  "cyber-crt",
  "rusted-boiler",
  "phone",
  "netlog",
  "holoboard",
  "memo",
  "laptop",
  "cctv",
  "datashard",
  "contract",
  "pass",
  "medical",
  // Universal & Analog (7)
  "evidence",
  "espionage-microfiche",
  "receipt",
  "newspaper",
  "polaroid",
  "postcard",
  "telegram"
], mo = {
  "weathered-metal": "rusted-boiler",
  "netrunner-terminal": "cyber-crt",
  crt: "cyber-crt",
  "parchment-cipher": "parchment",
  "archival-dossier": "evidence"
}, jc = [
  "primary",
  "accent",
  "surface",
  "text",
  "border"
], Ng = /^[#(),.%+\-\w\s/'"]+$/;
function Na(c) {
  if (typeof c != "string") return "tavern-wood";
  const f = c.trim();
  return f ? Object.prototype.hasOwnProperty.call(mo, f) ? mo[f] : f : "tavern-wood";
}
function go(c) {
  const f = {};
  if (!c || typeof c != "object") return f;
  for (const d of jc) {
    const r = c[d];
    if (typeof r != "string") continue;
    const v = r.trim();
    !v || v.length > 120 || Ng.test(v) && (/url\s*\(|expression\s*\(|javascript:/i.test(v) || (f[`--artifact-${d}`] = v));
  }
  return f;
}
const fb = ["LOW", "MODERATE", "HIGH", "LETHAL"], db = ["OPEN", "CLAIMED", "EXPIRED"], mb = ["ACTIVE", "COMPLETED", "FAILED"], hb = [
  "brass-tack",
  "wax-seal",
  "iron-nail",
  "rivet",
  "magnet",
  "holo-clip"
], bb = [
  "none",
  "guild",
  "urgent",
  "classified",
  "bounty"
], Yi = {
  allowPlayerClaims: !0,
  showTwistsToGMOnly: !0,
  autoTrackOnClaim: !0,
  allowPartyObjectiveChecks: !1
};
function gl(c) {
  return typeof c == "object" && c !== null && !Array.isArray(c);
}
function Kn(c, f) {
  return typeof f == "string" && c.includes(f);
}
function we(c, f = "") {
  return typeof c == "string" ? c.trim() : f;
}
function Xl(c, f) {
  return typeof c == "number" && Number.isFinite(c) ? c : f;
}
function Og(c) {
  switch (Na(c)) {
    case "rusted-boiler":
    case "tablet":
      return "rivet";
    case "cyber-crt":
    case "netlog":
    case "holoboard":
    case "phone":
    case "laptop":
    case "cctv":
    case "datashard":
    case "contract":
    case "pass":
    case "medical":
    case "memo":
      return "holo-clip";
    case "evidence":
    case "espionage-microfiche":
    case "receipt":
    case "newspaper":
    case "polaroid":
      return "magnet";
    default:
      return "brass-tack";
  }
}
const Ag = /* @__PURE__ */ new Set([
  ...ob,
  ...Object.keys(mo)
]);
function jg(c) {
  if (!gl(c)) return;
  const f = {};
  let d = !1;
  for (const r of jc) {
    const v = c[r];
    if (typeof v != "string") continue;
    const j = v.trim();
    !j || j.length > 120 || /^[#(),.%+\-\w\s/'"]+$/.test(j) && (/url\s*\(|expression\s*\(|javascript:/i.test(j) || (f[r] = j, d = !0));
  }
  return d ? f : void 0;
}
function zg(c, f, d, r) {
  if (!gl(c))
    return r.push(`activeContracts[${d}].objectives[${f}] must be an object.`), null;
  const v = we(c.text);
  if (!v)
    return r.push(`activeContracts[${d}].objectives[${f}].text must be a non-empty string.`), null;
  const j = we(c.id) || `obj-${d + 1}-${f + 1}`, M = typeof c.completed == "boolean" ? c.completed : !1, E = { id: j, text: v, completed: M };
  return c.isTwistObjective === !0 && (E.isTwistObjective = !0), E;
}
function _g(c, f, d) {
  if (c == null) return;
  if (!gl(c)) {
    d.push(`activeContracts[${f}].claimedBy was invalid and omitted.`);
    return;
  }
  const r = we(c.userId), v = we(c.characterName);
  if (!r || !v) {
    d.push(`activeContracts[${f}].claimedBy lacked userId or characterName and was omitted.`);
    return;
  }
  return {
    userId: r,
    characterName: v,
    timestamp: Xl(c.timestamp, Date.now())
  };
}
function Rg(c, f, d) {
  const r = Og(f);
  if (!gl(c))
    return {
      pinStyle: r,
      rotationDeg: (d % 5 - 2) * 1.1,
      wearSeed: (d + 1) * 137,
      stampStyle: "none"
    };
  const v = Kn(hb, c.pinStyle) ? c.pinStyle : r, j = Kn(bb, c.stampStyle) ? c.stampStyle : "none", M = Math.max(-12, Math.min(12, Xl(c.rotationDeg, 0))), E = Math.abs(Math.floor(Xl(c.wearSeed, (d + 1) * 137))), b = {
    pinStyle: v,
    rotationDeg: M,
    wearSeed: E,
    stampStyle: j
  };
  return gl(c.stampPosition) && (b.stampPosition = {
    x: Math.max(0, Math.min(100, Xl(c.stampPosition.x, 78))),
    y: Math.max(0, Math.min(100, Xl(c.stampPosition.y, 18))),
    rotationDeg: Math.max(
      -45,
      Math.min(45, Xl(c.stampPosition.rotationDeg, -12))
    )
  }), b;
}
function Mg(c, f, d, r, v) {
  if (!gl(c))
    return r.push(`activeContracts[${f}] must be an object.`), null;
  const j = we(c.title);
  if (!j)
    return r.push(`activeContracts[${f}].title is required.`), null;
  const M = we(c.id) || `contract-${f + 1}`, E = we(c.faction) || "Independent", b = we(c.summary), R = we(c.location) || "Unspecified", O = we(c.payout) || "Negotiable";
  let p = "MODERATE";
  c.riskLevel !== void 0 && (Kn(fb, c.riskLevel) ? p = c.riskLevel : v.push(
    `activeContracts[${f}].riskLevel "${String(c.riskLevel)}" is invalid; defaulted to MODERATE.`
  ));
  let B = "OPEN";
  c.status !== void 0 && (Kn(db, c.status) ? B = c.status : v.push(
    `activeContracts[${f}].status "${String(c.status)}" is invalid; defaulted to OPEN.`
  ));
  let V = "ACTIVE";
  c.questStatus !== void 0 && (Kn(mb, c.questStatus) ? V = c.questStatus : v.push(
    `activeContracts[${f}].questStatus "${String(c.questStatus)}" is invalid; defaulted to ACTIVE.`
  ));
  const D = Array.isArray(c.objectives) ? c.objectives : [], w = [];
  D.forEach((Tt, q) => {
    const Z = zg(Tt, q, f, r);
    Z && w.push(Z);
  });
  const F = we(c.timeLimit) || void 0, I = _g(c.claimedBy, f, v), wt = typeof c.gmTwist == "string" ? c.gmTwist : "", Yt = typeof c.twistRevealed == "boolean" ? c.twistRevealed : !1, ct = {
    id: M,
    title: j,
    faction: E,
    summary: b,
    objectives: w,
    location: R,
    payout: O,
    riskLevel: p,
    status: B,
    questStatus: V,
    gmTwist: wt,
    twistRevealed: Yt,
    visual: Rg(c.visual, d, f)
  };
  return F && (ct.timeLimit = F), I && (ct.claimedBy = I), ct;
}
function wg(c) {
  return gl(c) ? {
    allowPlayerClaims: typeof c.allowPlayerClaims == "boolean" ? c.allowPlayerClaims : Yi.allowPlayerClaims,
    showTwistsToGMOnly: typeof c.showTwistsToGMOnly == "boolean" ? c.showTwistsToGMOnly : Yi.showTwistsToGMOnly,
    autoTrackOnClaim: typeof c.autoTrackOnClaim == "boolean" ? c.autoTrackOnClaim : Yi.autoTrackOnClaim,
    allowPartyObjectiveChecks: typeof c.allowPartyObjectiveChecks == "boolean" ? c.allowPartyObjectiveChecks : Yi.allowPartyObjectiveChecks
  } : { ...Yi };
}
function po(c) {
  const f = [], d = [];
  if (!gl(c))
    return { ok: !1, errors: ["Board payload must be a JSON object."] };
  const r = we(c.title);
  r || f.push('Board "title" is required and must be a non-empty string.');
  let v = "tavern-wood";
  c.theme !== void 0 ? typeof c.theme == "string" && Ag.has(c.theme.trim()) ? v = Na(c.theme) : f.push(
    `Board "theme" must be a valid Tabletop Artifacts theme ID or legacy alias. Received "${String(c.theme)}".`
  ) : d.push('Board "theme" was missing; defaulted to "tavern-wood".'), c.activeContracts !== void 0 && !Array.isArray(c.activeContracts) && f.push('Board "activeContracts" must be an array.');
  const j = Array.isArray(c.activeContracts) ? c.activeContracts : [], M = [];
  if (j.forEach((O, p) => {
    const B = Mg(O, p, v, f, d);
    B && M.push(B);
  }), f.length > 0)
    return { ok: !1, errors: f };
  const E = Xl(c.schemaVersion, 1);
  E > 1 && d.push(
    `Board schemaVersion ${E} is newer than supported version 1.`
  );
  const b = jg(c.customCssVars), R = {
    schemaVersion: 1,
    id: we(c.id) || `board-${Date.now()}`,
    title: r,
    theme: v,
    subtitle: we(c.subtitle),
    activeContracts: M,
    settings: wg(c.settings)
  };
  return b && (R.customCssVars = b), { ok: !0, value: R, warnings: d };
}
function Dg(c) {
  try {
    const f = JSON.parse(c);
    return po(f);
  } catch (f) {
    return { ok: !1, errors: [`Failed to parse JSON: ${f instanceof Error ? f.message : "Invalid JSON syntax."}`] };
  }
}
function Ug(c) {
  return JSON.stringify(
    {
      ...c,
      schemaVersion: 1
    },
    null,
    2
  );
}
function vb(c, f) {
  return `${c}::${f}`;
}
function Fn(c) {
  return c.twistRevealed ? {
    ...c,
    objectives: c.objectives.map((f) => ({ ...f })),
    visual: { ...c.visual },
    claimedBy: c.claimedBy ? { ...c.claimedBy } : void 0
  } : {
    ...c,
    gmTwist: "",
    objectives: c.objectives.filter((f) => !f.isTwistObjective).map((f) => ({ ...f })),
    visual: { ...c.visual },
    claimedBy: c.claimedBy ? { ...c.claimedBy } : void 0
  };
}
function Jn(c) {
  const f = {
    ...c,
    settings: { ...c.settings },
    activeContracts: c.activeContracts.map(Fn)
  };
  return c.customCssVars && (f.customCssVars = { ...c.customCssVars }), f;
}
function Bg(c) {
  const f = {};
  for (const d of c.activeContracts) {
    const r = d.objectives.filter((v) => v.isTwistObjective).map((v) => ({ ...v }));
    (d.gmTwist.trim().length > 0 || r.length > 0) && (f[vb(c.id, d.id)] = {
      gmTwist: d.gmTwist,
      hiddenTwistObjectives: r
    });
  }
  return f;
}
function Hg(c, f) {
  const d = {
    ...c,
    settings: { ...c.settings },
    activeContracts: c.activeContracts.map((r) => {
      const v = f[vb(c.id, r.id)];
      if (!v) return r;
      const j = new Set(r.objectives.map((E) => E.id)), M = [
        ...r.objectives.map((E) => ({ ...E })),
        ...v.hiddenTwistObjectives.filter((E) => !j.has(E.id)).map((E) => ({ ...E }))
      ];
      return {
        ...r,
        gmTwist: r.gmTwist || v.gmTwist,
        objectives: M
      };
    })
  };
  return c.customCssVars && (d.customCssVars = { ...c.customCssVars }), d;
}
function gb(c, f, d) {
  if (!c.settings.allowPlayerClaims)
    return { ok: !1, reason: "CLAIMS_DISABLED" };
  const r = c.activeContracts.find((j) => j.id === f);
  if (!r)
    return { ok: !1, reason: "NOT_FOUND" };
  if (r.status !== "OPEN")
    return { ok: !1, reason: "NOT_OPEN" };
  const v = {
    ...r,
    status: "CLAIMED",
    questStatus: "ACTIVE",
    claimedBy: { ...d }
  };
  return {
    ok: !0,
    contract: v,
    board: {
      ...c,
      activeContracts: c.activeContracts.map(
        (j) => j.id === f ? v : j
      )
    }
  };
}
function pb(c, f, d, r) {
  var v;
  return r || c.settings.allowPartyObjectiveChecks ? !0 : ((v = f.claimedBy) == null ? void 0 : v.userId) === d;
}
function yb(c, f, d, r) {
  const v = c.activeContracts.find((b) => b.id === f);
  if (!v)
    return { ok: !1, reason: "CONTRACT_NOT_FOUND" };
  if (!pb(c, v, r.userId, r.isGM))
    return { ok: !1, reason: "FORBIDDEN" };
  const j = v.objectives.find((b) => b.id === d);
  if (!j)
    return { ok: !1, reason: "OBJECTIVE_NOT_FOUND" };
  const M = {
    ...j,
    completed: !j.completed
  }, E = {
    ...v,
    objectives: v.objectives.map(
      (b) => b.id === d ? M : b
    )
  };
  return {
    ok: !0,
    objective: M,
    contract: E,
    board: {
      ...c,
      activeContracts: c.activeContracts.map(
        (b) => b.id === f ? E : b
      )
    }
  };
}
function xb(c, f) {
  const d = c.activeContracts.find((b) => b.id === f);
  if (!d)
    return { ok: !1, reason: "NOT_FOUND" };
  if (d.twistRevealed)
    return { ok: !1, reason: "ALREADY_REVEALED" };
  const r = d.objectives.some(
    (b) => b.isTwistObjective === !0
  ), v = d.gmTwist.trim(), j = !r && v.length > 0, M = d.objectives.map((b) => ({ ...b }));
  j && M.push({
    id: `twist-${d.id}`,
    text: v,
    completed: !1,
    isTwistObjective: !0
  });
  const E = {
    ...d,
    twistRevealed: !0,
    objectives: M
  };
  return {
    ok: !0,
    addedAutoObjective: j,
    contract: E,
    board: {
      ...c,
      activeContracts: c.activeContracts.map(
        (b) => b.id === f ? E : b
      )
    }
  };
}
function Sb(c, f, d) {
  return {
    ...c,
    activeContracts: c.activeContracts.map((r) => {
      if (r.id !== f) return r;
      if (d === "OPEN") {
        const v = {
          ...r,
          status: "OPEN",
          questStatus: "ACTIVE"
        };
        return delete v.claimedBy, v;
      }
      return {
        ...r,
        status: d
      };
    })
  };
}
function Tb(c, f, d) {
  return {
    ...c,
    activeContracts: c.activeContracts.map(
      (r) => r.id === f ? { ...r, questStatus: d } : r
    )
  };
}
function Cb(c) {
  const f = [];
  for (const d of c)
    for (const r of d.activeContracts)
      r.status === "CLAIMED" && f.push({
        boardId: d.id,
        boardTitle: d.title,
        boardTheme: d.theme,
        allowPartyObjectiveChecks: d.settings.allowPartyObjectiveChecks,
        contract: r
      });
  return f.sort(
    (d, r) => {
      var v, j;
      return (((v = r.contract.claimedBy) == null ? void 0 : v.timestamp) ?? 0) - (((j = d.contract.claimedBy) == null ? void 0 : j.timestamp) ?? 0);
    }
  ), f;
}
function Eb(c) {
  let f = c >>> 0;
  return () => {
    f = f + 1831565813 >>> 0;
    let d = Math.imul(f ^ f >>> 15, 1 | f);
    return d = d + Math.imul(d ^ d >>> 7, 61 | d) ^ d, ((d ^ d >>> 14) >>> 0) / 4294967296;
  };
}
function la(c, f) {
  const d = Math.floor(c() * f.length);
  return f[Math.min(d, f.length - 1)];
}
function Nb(c, f, d) {
  const r = [...f], v = [], j = Math.min(d, r.length);
  for (let M = 0; M < j; M++) {
    const E = Math.floor(c() * r.length);
    v.push(r.splice(E, 1)[0]);
  }
  return v;
}
function yo(c) {
  const f = Na(c);
  return f === "cyber-crt" || f === "netlog" || f === "holoboard" || f === "datashard" || f === "contract" || f === "cctv" || f === "phone" || f === "laptop" || f === "memo" ? "netrunner-terminal" : f === "rusted-boiler" || f === "pass" || f === "medical" || f === "espionage-microfiche" || f === "evidence" ? "weathered-metal" : "tavern-wood";
}
const Ob = {
  "tavern-wood": {
    boardTitles: [
      "The Gilded Boar Bounty Board",
      "Crossroads Guild Noticeboard",
      "Oakhaven Mercenary Post"
    ],
    boardSubtitles: [
      "Tear down a notice to claim exclusive rights. Guild tithe applies.",
      "Coin paid on proof of deed. Ask the barkeep for sealed writs."
    ],
    titles: [
      "Silence the Hollow Bell",
      "Escort the Apothecary Wagon",
      "Bounty: Red-Tusk Manticore",
      "Recover the Sunken Signet",
      "Clear the Mill Cellar",
      "Track the Salt-Road Bandits"
    ],
    factions: [
      "Lantern Keepers",
      "Oakhaven Merchants Guild",
      "Warden-Captain Halstead",
      "Sisters of the Pale Root",
      "Ironwrights Conclave"
    ],
    locations: [
      "Old Briarwood Chapel",
      "Mistfen Causeway",
      "Cinder Ridge Quarry",
      "Drowned Mill on the Greywater",
      "Southgate Caravan Yard"
    ],
    summaries: [
      "Travelers report eerie chimes echoing from the ruins after dusk. Three scouts failed to return.",
      "A fragile shipment of moon-distilled tonics must reach the border fort before the solstice fog rolls in.",
      "Livestock have vanished along the ridge. Bring back the beast’s horn or collar as proof of kill.",
      "Floodwaters exposed a collapsed vault beneath the old weir. Retrieve the alderman’s brass signet intact.",
      "Grain sacks are disappearing overnight and the miller swears he heard scratching behind the stone masonry."
    ],
    objectives: [
      "Investigate the site and interview local witnesses",
      "Neutralize the primary threat without alerting the surrounding wilds",
      "Recover proof of completion for the patron",
      "Return safely to the tavern before the deadline",
      "Inspect the hidden cellar behind the collapsed masonry"
    ],
    payouts: [
      "180 gp + 2 Healing Draughts",
      "250 gp (half on signature)",
      "400 gp & Guild Writ of Passage",
      "120 gp + Silvered Dagger",
      "320 gp from the Alderman’s Coffer"
    ],
    timeLimits: ["3 Days", "Before New Moon", "48 Hours", "End of Market Week"],
    gmTwists: [
      "The patron secretly caused the problem and plans to ambush the party when they deliver the proof.",
      'The "monster" is actually a cursed noble trying to protect an abandoned child.',
      "A rival mercenary band already tore down a duplicate notice and is waiting inside.",
      "The recovered relic is bound to a restless spirit that refuses to leave the ruins."
    ],
    pins: ["brass-tack", "wax-seal", "iron-nail"],
    stamps: ["none", "guild", "bounty", "urgent"]
  },
  "weathered-metal": {
    boardTitles: [
      "Sector 7 Dispatch Bulkhead",
      "Outpost Kestrel Contract Roster",
      "Orbital Salvage & Recon Board"
    ],
    boardSubtitles: [
      "AUTHORIZED CONTRACTORS ONLY — VERIFY TRANSPONDER BEFORE DEPLOYMENT.",
      "Hazard pay subject to salvage inspection at Airlock 4."
    ],
    titles: [
      "Salvage Black Box: ISV Peregrine",
      "Purge Coolant Intake Drones",
      "Perimeter Relay Recalibration",
      "Extract Stranded Geo-Survey Team",
      "Neutralize Rogue Loader Mech",
      "Secure Smuggled Isotope Crate"
    ],
    factions: [
      "Helios Mining Consortium",
      "Frontier Marshal Office",
      "Dockworkers Union Local 19",
      "Vanguard Salvage Corps",
      "Station Control — Deck C"
    ],
    locations: [
      "Drydock Bay 12 (Depressurized)",
      "Crater Rim Relay 04",
      "Sub-Level 9 Coolant Tunnels",
      "Wreck of the ISV Peregrine",
      "Fuel Depot Gamma"
    ],
    summaries: [
      "A derelict freighter drifted into the outer beacon ring. Pull its flight recorder before scavengers strip the hull.",
      "Automated maintenance drones have gone hostile after a firmware brownout. Clear the manifold without rupturing the pipes.",
      "Dust storms knocked out the eastern comm array. Replace the burnt transponder core and verify uplink.",
      "Contact lost with a four-person core-drilling crew 14 hours ago. Locate their beacon and bring them home.",
      "A heavy cargo walker locked itself inside Hangar 3 and is welding the blast doors shut."
    ],
    objectives: [
      "Breach the perimeter and establish local comms",
      "Locate and secure the primary objective hardware",
      "Contain or disable hostile automated defenses",
      "Upload telemetry logs at Dock Control",
      "Confirm zero radiation leakage before extraction"
    ],
    payouts: [
      "1,400 Credits + Fuel Voucher",
      "2,200 Credits (Hazard Tier II)",
      "950 Credits + Military Med-Kit",
      "3,100 Credits + Salvage Rights (20%)",
      "1,800 Credits upon Telemetry Verification"
    ],
    timeLimits: ["18 Hours (O2 Reserve)", "Before Orbital Window", "72 Hours", "06:00 Station Time"],
    gmTwists: [
      "The black box contains evidence that the hiring corporation intentionally scuttled the ship.",
      'One of the "stranded" crew members is an undercover corporate saboteur.',
      "Station security remotely locks the airlock once the objective is retrieved.",
      "The rogue drones are actually containing a bio-hazard sealed behind Bulkhead 9."
    ],
    pins: ["rivet", "magnet", "iron-nail"],
    stamps: ["none", "urgent", "classified", "bounty"]
  },
  "netrunner-terminal": {
    boardTitles: [
      "// DARKNET_GIG_TERMINAL v4.9",
      "FIXER://NIGHT-MARKET.ONION",
      "ZERO-DAY CONTRACT FEED [ENCRYPTED]"
    ],
    boardSubtitles: [
      "SPOOFED NODE ACTIVE — BURN CREDENTIALS AFTER ACCEPTING CONTRACT.",
      "ESCROW LOCKED IN SMART-CONTRACT. NO WITNESSES, NO REFUNDS."
    ],
    titles: [
      "Siphon Biometric Ledger",
      "Ghost-Wipe Witness Footage",
      "Hijack Mag-Lev Courier Pod",
      "Plant Backdoor in Synth-Clinic",
      "Flatline Rogue ICE Daemon",
      "Extract Defector from Sky-Lounge"
    ],
    factions: [
      "Fixer: Vesper-09",
      "Chrome Lotus Syndicate",
      "NullSec Collective",
      "Kuroda Black-Ops (Proxy)",
      "Neon Sprawl Runners"
    ],
    locations: [
      "Arcology Spire — Floor 64",
      "Sub-Grid Server Vault B2",
      "Kowloon Neon Transit Line",
      "BioPulse Augmentation Clinic",
      "Club Overdrive VIP Subnet"
    ],
    summaries: [
      "A mid-tier exec keeps an air-gapped shard with off-book payoffs. Clone it without tripping the silent trace.",
      "Traffic cams caught a client leaving the wrong penthouse. Scrub the 4-minute window across three municipal mirrors.",
      "An armored courier drone crosses Sector 4 at midnight. Spoof its drop coordinates and lift the prototype.",
      "Slip a persistent rootkit into the clinic’s diagnostic terminal before morning shift starts.",
      "A rogue AI fragment is holding a fixer’s escrow server hostage. Jack in and sever its neural tether."
    ],
    objectives: [
      "Bypass outer ICE or physical mag-lock undetected",
      "Access the target air-gapped terminal or vault",
      "Exfiltrate payload and scrub access logs",
      "Drop data-shard at the dead-drop locker",
      "Maintain radio silence until trace counter resets"
    ],
    payouts: [
      "4,500 Eurobucks (Escrow)",
      "6,000 Credits + Rare Deck Daemon",
      "3,200 Eurobucks + Clean Burner ID",
      "8,500 Credits (Split on Delivery)",
      "5,000 Eurobucks + Ripperdoc Favor"
    ],
    timeLimits: ["23:59 UTC", "04:00 Grid Reset", "12 Hours", "Before Shift Change"],
    gmTwists: [
      "The fixer’s proxy is actually corporate counter-intel running a honeypot sting.",
      "The data-shard contains a live sentient construct that bargains with the runner for its freedom.",
      "A rival crew’s netrunner is already inside the subnet and starts tripping alarms to frame you.",
      "The target exec is already dead; the security team is clearing the scene when you arrive."
    ],
    pins: ["holo-clip", "magnet"],
    stamps: ["none", "classified", "urgent", "bounty"]
  }
}, Gg = ["LOW", "MODERATE", "HIGH", "LETHAL"];
function Ab(c, f = {}) {
  const d = f.seed ?? Date.now(), r = Eb(d), v = yo(c), j = Ob[v], M = f.idPrefix ?? `contract-${Math.abs(d)}`, E = Nb(r, j.objectives, 3), b = v === "netrunner-terminal" ? 0 : Number(((r() - 0.5) * 4.4).toFixed(2)), R = la(r, j.stamps);
  return {
    id: `${M}`,
    title: la(r, j.titles),
    faction: la(r, j.factions),
    summary: la(r, j.summaries),
    objectives: E.map((O, p) => ({
      id: `${M}-obj-${p + 1}`,
      text: O,
      completed: !1
    })),
    location: la(r, j.locations),
    payout: la(r, j.payouts),
    riskLevel: la(r, Gg),
    timeLimit: la(r, j.timeLimits),
    status: "OPEN",
    questStatus: "ACTIVE",
    gmTwist: la(r, j.gmTwists),
    twistRevealed: !1,
    visual: {
      pinStyle: la(r, j.pins),
      rotationDeg: b,
      wearSeed: Math.floor(r() * 1e4),
      stampStyle: R,
      stampPosition: R === "none" ? void 0 : {
        x: Math.floor(68 + r() * 18),
        y: Math.floor(12 + r() * 18),
        rotationDeg: Math.floor(-20 + r() * 24)
      }
    }
  };
}
function Lg(c, f = {}) {
  const d = f.seed ?? 1337, r = Eb(d), v = yo(c), j = Ob[v], M = Math.max(1, Math.min(8, f.contractCount ?? 4)), E = Na(c), R = Nb(r, j.titles, M).map((O, p) => ({
    ...Ab(E, {
      seed: d + (p + 1) * 997,
      idPrefix: `contract-${E.slice(0, 3)}-${p + 1}`
    }),
    title: O
  }));
  return {
    schemaVersion: 1,
    id: `board-${E}-${Math.abs(d)}`,
    title: la(r, j.boardTitles),
    theme: E,
    subtitle: la(r, j.boardSubtitles),
    activeContracts: R,
    settings: { ...Yi }
  };
}
function qg(c, f = Date.now()) {
  const d = yo(c), r = d === "tavern-wood" ? "brass-tack" : d === "weathered-metal" ? "rivet" : "holo-clip";
  return {
    id: `contract-${Math.abs(f)}`,
    title: "Untitled Contract",
    faction: "Independent",
    summary: "Describe the job brief, stakes, and contact details.",
    objectives: [
      {
        id: `obj-${Math.abs(f)}-1`,
        text: "Complete the primary objective",
        completed: !1
      }
    ],
    location: "Unknown",
    payout: "100 gp",
    riskLevel: "MODERATE",
    timeLimit: "3 Days",
    status: "OPEN",
    questStatus: "ACTIVE",
    gmTwist: "",
    twistRevealed: !1,
    visual: {
      pinStyle: r,
      rotationDeg: d === "netrunner-terminal" ? 0 : -1.2,
      wearSeed: Math.abs(f) % 9999,
      stampStyle: "none"
    }
  };
}
function Yg(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var io = { exports: {} }, st = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zh;
function Vg() {
  if (Zh) return st;
  Zh = 1;
  var c = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), M = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), R = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), B = Symbol.for("react.view_transition"), V = Symbol.iterator;
  function D(g) {
    return g === null || typeof g != "object" ? null : (g = V && g[V] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var w = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, F = Object.assign, I = {};
  function wt(g, U, $) {
    this.props = g, this.context = U, this.refs = I, this.updater = $ || w;
  }
  wt.prototype.isReactComponent = {}, wt.prototype.setState = function(g, U) {
    if (typeof g != "object" && typeof g != "function" && g != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, g, U, "setState");
  }, wt.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function Yt() {
  }
  Yt.prototype = wt.prototype;
  function ct(g, U, $) {
    this.props = g, this.context = U, this.refs = I, this.updater = $ || w;
  }
  var Tt = ct.prototype = new Yt();
  Tt.constructor = ct, F(Tt, wt.prototype), Tt.isPureReactComponent = !0;
  var q = Array.isArray;
  function Z() {
  }
  var nt = { H: null, A: null, T: null, S: null }, Vt = Object.prototype.hasOwnProperty;
  function Ut(g, U, $) {
    var k = $.ref;
    return {
      $$typeof: c,
      type: g,
      key: U,
      ref: k !== void 0 ? k : null,
      props: $
    };
  }
  function It(g, U) {
    return Ut(g.type, U, g.props);
  }
  function ue(g) {
    return typeof g == "object" && g !== null && g.$$typeof === c;
  }
  function Jt(g) {
    var U = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function($) {
      return U[$];
    });
  }
  var fa = /\/+/g;
  function $t(g, U) {
    return typeof g == "object" && g !== null && g.key != null ? Jt("" + g.key) : U.toString(36);
  }
  function Y(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (typeof g.status == "string" ? g.then(Z, Z) : (g.status = "pending", g.then(
          function(U) {
            g.status === "pending" && (g.status = "fulfilled", g.value = U);
          },
          function(U) {
            g.status === "pending" && (g.status = "rejected", g.reason = U);
          }
        )), g.status) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function et(g, U, $, k, pt) {
    var mt = typeof g;
    (mt === "undefined" || mt === "boolean") && (g = null);
    var St = !1;
    if (g === null) St = !0;
    else
      switch (mt) {
        case "bigint":
        case "string":
        case "number":
          St = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case c:
            case f:
              St = !0;
              break;
            case O:
              return St = g._init, et(
                St(g._payload),
                U,
                $,
                k,
                pt
              );
          }
      }
    if (St)
      return pt = pt(g), St = k === "" ? "." + $t(g, 0) : k, q(pt) ? ($ = "", St != null && ($ = St.replace(fa, "$&/") + "/"), et(pt, U, $, "", function(Xe) {
        return Xe;
      })) : pt != null && (ue(pt) && (pt = It(
        pt,
        $ + (pt.key == null || g && g.key === pt.key ? "" : ("" + pt.key).replace(
          fa,
          "$&/"
        ) + "/") + St
      )), U.push(pt)), 1;
    St = 0;
    var K = k === "" ? "." : k + ":";
    if (q(g))
      for (var at = 0; at < g.length; at++)
        k = g[at], mt = K + $t(k, at), St += et(
          k,
          U,
          $,
          mt,
          pt
        );
    else if (at = D(g), typeof at == "function")
      for (g = at.call(g), at = 0; !(k = g.next()).done; )
        k = k.value, mt = K + $t(k, at++), St += et(
          k,
          U,
          $,
          mt,
          pt
        );
    else if (mt === "object") {
      if (typeof g.then == "function")
        return et(
          Y(g),
          U,
          $,
          k,
          pt
        );
      throw U = String(g), Error(
        "Objects are not valid as a React child (found: " + (U === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : U) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return St;
  }
  function ut(g, U, $) {
    if (g == null) return g;
    var k = [], pt = 0;
    return et(g, k, "", "", function(mt) {
      return U.call($, mt, pt++);
    }), k;
  }
  function zt(g) {
    if (g._status === -1) {
      var U = g._result, $ = U();
      $.then(
        function(k) {
          (g._status === 0 || g._status === -1) && (g._status = 1, g._result = k, $.status === void 0 && ($.status = "fulfilled", $.value = k));
        },
        function(k) {
          (g._status === 0 || g._status === -1) && (g._status = 2, g._result = k, $.status === void 0 && ($.status = "rejected", $.reason = k));
        }
      ), g._status === -1 && (g._status = 0, g._result = $);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var xt = typeof reportError == "function" ? reportError : function(g) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var U = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof g == "object" && g !== null && typeof g.message == "string" ? String(g.message) : String(g),
        error: g
      });
      if (!window.dispatchEvent(U)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", g);
      return;
    }
    console.error(g);
  };
  function ae(g) {
    var U = nt.T, $ = {};
    $.types = U !== null ? U.types : null, nt.T = $;
    try {
      var k = g(), pt = nt.S;
      pt !== null && pt($, k), typeof k == "object" && k !== null && typeof k.then == "function" && k.then(Z, xt);
    } catch (mt) {
      xt(mt);
    } finally {
      U !== null && $.types !== null && (U.types = $.types), nt.T = U;
    }
  }
  function dt(g) {
    var U = nt.T;
    if (U !== null) {
      var $ = U.types;
      $ === null ? U.types = [g] : $.indexOf(g) === -1 && $.push(g);
    } else ae(dt.bind(null, g));
  }
  var G = {
    map: ut,
    forEach: function(g, U, $) {
      ut(
        g,
        function() {
          U.apply(this, arguments);
        },
        $
      );
    },
    count: function(g) {
      var U = 0;
      return ut(g, function() {
        U++;
      }), U;
    },
    toArray: function(g) {
      return ut(g, function(U) {
        return U;
      }) || [];
    },
    only: function(g) {
      if (!ue(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return st.Activity = p, st.Children = G, st.Component = wt, st.Fragment = d, st.Profiler = v, st.PureComponent = ct, st.StrictMode = r, st.Suspense = b, st.ViewTransition = B, st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = nt, st.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return nt.H.useMemoCache(g);
    }
  }, st.addTransitionType = dt, st.cache = function(g) {
    return function() {
      return g.apply(null, arguments);
    };
  }, st.cacheSignal = function() {
    return null;
  }, st.cloneElement = function(g, U, $) {
    if (g == null)
      throw Error(
        "The argument must be a React element, but you passed " + g + "."
      );
    var k = F({}, g.props), pt = g.key;
    if (U != null)
      for (mt in U.key !== void 0 && (pt = "" + U.key), U)
        !Vt.call(U, mt) || mt === "key" || mt === "__self" || mt === "__source" || mt === "ref" && U.ref === void 0 || (k[mt] = U[mt]);
    var mt = arguments.length - 2;
    if (mt === 1) k.children = $;
    else if (1 < mt) {
      for (var St = Array(mt), K = 0; K < mt; K++)
        St[K] = arguments[K + 2];
      k.children = St;
    }
    return Ut(g.type, pt, k);
  }, st.createContext = function(g) {
    return g = {
      $$typeof: M,
      _currentValue: g,
      _currentValue2: g,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, g.Provider = g, g.Consumer = {
      $$typeof: j,
      _context: g
    }, g;
  }, st.createElement = function(g, U, $) {
    var k, pt = {}, mt = null;
    if (U != null)
      for (k in U.key !== void 0 && (mt = "" + U.key), U)
        Vt.call(U, k) && k !== "key" && k !== "__self" && k !== "__source" && (pt[k] = U[k]);
    var St = arguments.length - 2;
    if (St === 1) pt.children = $;
    else if (1 < St) {
      for (var K = Array(St), at = 0; at < St; at++)
        K[at] = arguments[at + 2];
      pt.children = K;
    }
    if (g && g.defaultProps)
      for (k in St = g.defaultProps, St)
        pt[k] === void 0 && (pt[k] = St[k]);
    return Ut(g, mt, pt);
  }, st.createRef = function() {
    return { current: null };
  }, st.forwardRef = function(g) {
    return { $$typeof: E, render: g };
  }, st.isValidElement = ue, st.lazy = function(g) {
    return {
      $$typeof: O,
      _payload: { _status: -1, _result: g },
      _init: zt
    };
  }, st.memo = function(g, U) {
    return {
      $$typeof: R,
      type: g,
      compare: U === void 0 ? null : U
    };
  }, st.startTransition = ae, st.unstable_useCacheRefresh = function() {
    return nt.H.useCacheRefresh();
  }, st.use = function(g) {
    return nt.H.use(g);
  }, st.useActionState = function(g, U, $) {
    return nt.H.useActionState(g, U, $);
  }, st.useCallback = function(g, U) {
    return nt.H.useCallback(g, U);
  }, st.useContext = function(g) {
    return nt.H.useContext(g);
  }, st.useDebugValue = function() {
  }, st.useDeferredValue = function(g, U) {
    return nt.H.useDeferredValue(g, U);
  }, st.useEffect = function(g, U) {
    return nt.H.useEffect(g, U);
  }, st.useEffectEvent = function(g) {
    return nt.H.useEffectEvent(g);
  }, st.useId = function() {
    return nt.H.useId();
  }, st.useImperativeHandle = function(g, U, $) {
    return nt.H.useImperativeHandle(g, U, $);
  }, st.useInsertionEffect = function(g, U) {
    return nt.H.useInsertionEffect(g, U);
  }, st.useLayoutEffect = function(g, U) {
    return nt.H.useLayoutEffect(g, U);
  }, st.useMemo = function(g, U) {
    return nt.H.useMemo(g, U);
  }, st.useOptimistic = function(g, U) {
    return nt.H.useOptimistic(g, U);
  }, st.useReducer = function(g, U, $) {
    return nt.H.useReducer(g, U, $);
  }, st.useRef = function(g) {
    return nt.H.useRef(g);
  }, st.useState = function(g) {
    return nt.H.useState(g);
  }, st.useSyncExternalStore = function(g, U, $) {
    return nt.H.useSyncExternalStore(
      g,
      U,
      $
    );
  }, st.useTransition = function() {
    return nt.H.useTransition();
  }, st.version = "19.3.1", st;
}
var Kh;
function xo() {
  return Kh || (Kh = 1, io.exports = Vg()), io.exports;
}
var tt = xo();
const kg = /* @__PURE__ */ Yg(tt);
var no = { exports: {} }, Qn = {}, uo = { exports: {} }, co = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jh;
function Qg() {
  return Jh || (Jh = 1, (function(c) {
    function f(Y, et) {
      var ut = Y.length;
      Y.push(et);
      t: for (; 0 < ut; ) {
        var zt = ut - 1 >>> 1, xt = Y[zt];
        if (0 < v(xt, et))
          Y[zt] = et, Y[ut] = xt, ut = zt;
        else break t;
      }
    }
    function d(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function r(Y) {
      if (Y.length === 0) return null;
      var et = Y[0], ut = Y.pop();
      if (ut !== et) {
        Y[0] = ut;
        t: for (var zt = 0, xt = Y.length, ae = xt >>> 1; zt < ae; ) {
          var dt = 2 * (zt + 1) - 1, G = Y[dt], g = dt + 1, U = Y[g];
          if (0 > v(G, ut))
            g < xt && 0 > v(U, G) ? (Y[zt] = U, Y[g] = ut, zt = g) : (Y[zt] = G, Y[dt] = ut, zt = dt);
          else if (g < xt && 0 > v(U, ut))
            Y[zt] = U, Y[g] = ut, zt = g;
          else break t;
        }
      }
      return et;
    }
    function v(Y, et) {
      var ut = Y.sortIndex - et.sortIndex;
      return ut !== 0 ? ut : Y.id - et.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var j = performance;
      c.unstable_now = function() {
        return j.now();
      };
    } else {
      var M = Date, E = M.now();
      c.unstable_now = function() {
        return M.now() - E;
      };
    }
    var b = [], R = [], O = 1, p = null, B = 3, V = !1, D = !1, w = !1, F = !1, I = typeof setTimeout == "function" ? setTimeout : null, wt = typeof clearTimeout == "function" ? clearTimeout : null, Yt = typeof setImmediate < "u" ? setImmediate : null;
    function ct(Y) {
      for (var et = d(R); et !== null; ) {
        if (et.callback === null) r(R);
        else if (et.startTime <= Y)
          r(R), et.sortIndex = et.expirationTime, f(b, et);
        else break;
        et = d(R);
      }
    }
    function Tt(Y) {
      if (w = !1, ct(Y), !D)
        if (d(b) !== null)
          D = !0, q || (q = !0, ue());
        else {
          var et = d(R);
          et !== null && $t(Tt, et.startTime - Y);
        }
    }
    var q = !1, Z = -1, nt = 5, Vt = -1;
    function Ut() {
      return F ? !0 : !(c.unstable_now() - Vt < nt);
    }
    function It() {
      if (F = !1, q) {
        var Y = c.unstable_now();
        Vt = Y;
        var et = !0;
        try {
          t: {
            D = !1, w && (w = !1, wt(Z), Z = -1), V = !0;
            var ut = B;
            try {
              e: {
                for (ct(Y), p = d(b); p !== null && !(p.expirationTime > Y && Ut()); ) {
                  var zt = p.callback;
                  if (typeof zt == "function") {
                    p.callback = null, B = p.priorityLevel;
                    var xt = zt(
                      p.expirationTime <= Y
                    );
                    if (Y = c.unstable_now(), typeof xt == "function") {
                      p.callback = xt, ct(Y), et = !0;
                      break e;
                    }
                    p === d(b) && r(b), ct(Y);
                  } else r(b);
                  p = d(b);
                }
                if (p !== null) et = !0;
                else {
                  var ae = d(R);
                  ae !== null && $t(
                    Tt,
                    ae.startTime - Y
                  ), et = !1;
                }
              }
              break t;
            } finally {
              p = null, B = ut, V = !1;
            }
            et = void 0;
          }
        } finally {
          et ? ue() : q = !1;
        }
      }
    }
    var ue;
    if (typeof Yt == "function")
      ue = function() {
        Yt(It);
      };
    else if (typeof MessageChannel < "u") {
      var Jt = new MessageChannel(), fa = Jt.port2;
      Jt.port1.onmessage = It, ue = function() {
        fa.postMessage(null);
      };
    } else
      ue = function() {
        I(It, 0);
      };
    function $t(Y, et) {
      Z = I(function() {
        Y(c.unstable_now());
      }, et);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, c.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : nt = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, c.unstable_next = function(Y) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var et = 3;
          break;
        default:
          et = B;
      }
      var ut = B;
      B = et;
      try {
        return Y();
      } finally {
        B = ut;
      }
    }, c.unstable_requestPaint = function() {
      F = !0;
    }, c.unstable_runWithPriority = function(Y, et) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var ut = B;
      B = Y;
      try {
        return et();
      } finally {
        B = ut;
      }
    }, c.unstable_scheduleCallback = function(Y, et, ut) {
      var zt = c.unstable_now();
      switch (typeof ut == "object" && ut !== null ? (ut = ut.delay, ut = typeof ut == "number" && 0 < ut ? zt + ut : zt) : ut = zt, Y) {
        case 1:
          var xt = -1;
          break;
        case 2:
          xt = 250;
          break;
        case 5:
          xt = 1073741823;
          break;
        case 4:
          xt = 1e4;
          break;
        default:
          xt = 5e3;
      }
      return xt = ut + xt, Y = {
        id: O++,
        callback: et,
        priorityLevel: Y,
        startTime: ut,
        expirationTime: xt,
        sortIndex: -1
      }, ut > zt ? (Y.sortIndex = ut, f(R, Y), d(b) === null && Y === d(R) && (w ? (wt(Z), Z = -1) : w = !0, $t(Tt, ut - zt))) : (Y.sortIndex = xt, f(b, Y), D || V || (D = !0, q || (q = !0, ue()))), Y;
    }, c.unstable_shouldYield = Ut, c.unstable_wrapCallback = function(Y) {
      var et = B;
      return function() {
        var ut = B;
        B = et;
        try {
          return Y.apply(this, arguments);
        } finally {
          B = ut;
        }
      };
    };
  })(co)), co;
}
var $h;
function Xg() {
  return $h || ($h = 1, uo.exports = Qg()), uo.exports;
}
var so = { exports: {} }, ge = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fh;
function Zg() {
  if (Fh) return ge;
  Fh = 1;
  var c = xo();
  function f(O) {
    var p = "https://react.dev/errors/" + O;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        p += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + O + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var r = {
    d: {
      f: d,
      r: function() {
        throw Error(f(522));
      },
      D: d,
      C: d,
      L: d,
      m: d,
      X: d,
      S: d,
      M: d
    },
    p: 0,
    findDOMNode: null
  }, v = Symbol.for("react.portal"), j = Symbol.for("react.recoverable"), M = Symbol.for("react.optimistic_key");
  function E(O, p, B) {
    var V = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: v,
      key: V == null ? null : V === M ? M : "" + V,
      children: O,
      containerInfo: p,
      implementation: B
    };
  }
  var b = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function R(O, p) {
    if (O === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ge.browser = function(O) {
    return { $$typeof: j, _reason: O };
  }, ge.createPortal = function(O, p) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(f(299));
    return E(O, p, null, B);
  }, ge.flushSync = function(O) {
    var p = b.T, B = r.p;
    try {
      if (b.T = null, r.p = 2, O) return O();
    } finally {
      b.T = p, r.p = B, r.d.f();
    }
  }, ge.preconnect = function(O, p) {
    typeof O == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, r.d.C(O, p));
  }, ge.prefetchDNS = function(O) {
    typeof O == "string" && r.d.D(O);
  }, ge.preinit = function(O, p) {
    if (typeof O == "string" && p && typeof p.as == "string") {
      var B = p.as, V = R(B, p.crossOrigin), D = typeof p.integrity == "string" ? p.integrity : void 0, w = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      B === "style" ? r.d.S(
        O,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: V,
          integrity: D,
          fetchPriority: w
        }
      ) : B === "script" && r.d.X(O, {
        crossOrigin: V,
        integrity: D,
        fetchPriority: w,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, ge.preinitModule = function(O, p) {
    if (typeof O == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var B = R(
            p.as,
            p.crossOrigin
          );
          r.d.M(O, {
            crossOrigin: B,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && r.d.M(O);
  }, ge.preload = function(O, p) {
    if (typeof O == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var B = p.as, V = R(B, p.crossOrigin);
      r.d.L(O, B, {
        crossOrigin: V,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, ge.preloadModule = function(O, p) {
    if (typeof O == "string")
      if (p) {
        var B = R(p.as, p.crossOrigin);
        r.d.m(O, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: B,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else r.d.m(O);
  }, ge.requestFormReset = function(O) {
    r.d.r(O);
  }, ge.unstable_batchedUpdates = function(O, p) {
    return O(p);
  }, ge.useFormState = function(O, p, B) {
    return b.H.useFormState(O, p, B);
  }, ge.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, ge.version = "19.3.1", ge;
}
var Ih;
function Kg() {
  if (Ih) return so.exports;
  Ih = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), so.exports = Zg(), so.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wh;
function Jg() {
  if (Wh) return Qn;
  Wh = 1;
  var c = Xg(), f = xo(), d = Kg();
  function r(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function v(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function j(t) {
    for (var e = t, a = e; a && !a.alternate; )
      e = a, (e.flags & 4098) !== 0 && (t = e.return), a = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function M(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function E(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function b(t) {
    if (j(t) !== t)
      throw Error(r(188));
  }
  function R(t) {
    var e = t.alternate;
    if (!e) {
      if (e = j(t), e === null) throw Error(r(188));
      return e !== t ? null : t;
    }
    for (var a = t, l = e; ; ) {
      var i = a.return;
      if (i === null) break;
      var n = i.alternate;
      if (n === null) {
        if (l = i.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (i.child === n.child) {
        for (n = i.child; n; ) {
          if (n === a) return b(i), t;
          if (n === l) return b(i), e;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== l.return) a = i, l = n;
      else {
        for (var u = !1, s = i.child; s; ) {
          if (s === a) {
            u = !0, a = i, l = n;
            break;
          }
          if (s === l) {
            u = !0, l = i, a = n;
            break;
          }
          s = s.sibling;
        }
        if (!u) {
          for (s = n.child; s; ) {
            if (s === a) {
              u = !0, a = n, l = i;
              break;
            }
            if (s === l) {
              u = !0, l = n, a = i;
              break;
            }
            s = s.sibling;
          }
          if (!u) throw Error(r(189));
        }
      }
      if (a.alternate !== l) throw Error(r(190));
    }
    if (a.tag !== 3) throw Error(r(188));
    return a.stateNode.current === a ? t : e;
  }
  function O(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = O(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function p(t, e, a, l, i, n) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, l, i, n) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        e,
        a,
        l,
        i,
        n
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function B(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function V(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function D(t) {
    var e = [null, null], a = B(t);
    return a === null || w(
      e,
      t,
      a.child,
      { foundSelf: !1 }
    ), e;
  }
  function w(t, e, a, l) {
    for (; a !== null; ) {
      if (a === e) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return t[1] = a, !0;
        t[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && w(
        t,
        e,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function F(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var I = null, wt = null;
  function Yt(t, e, a) {
    return t === a ? !0 : t === e ? (I = t, !0) : !1;
  }
  function ct(t, e, a) {
    return t === a ? (wt = t, !1) : t === e ? (wt !== null && (I = t), !0) : !1;
  }
  function Tt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function q(t, e, a) {
    for (var l = 0, i = t; i; i = a(i)) l++;
    i = 0;
    for (var n = e; n; n = a(n)) i++;
    for (; 0 < l - i; ) t = a(t), l--;
    for (; 0 < i - l; ) e = a(e), i--;
    for (; l--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = a(t), e = a(e);
    }
    return null;
  }
  var Z = Object.assign, nt = Symbol.for("react.element"), Vt = Symbol.for("react.transitional.element"), Ut = Symbol.for("react.portal"), It = Symbol.for("react.fragment"), ue = Symbol.for("react.strict_mode"), Jt = Symbol.for("react.profiler"), fa = Symbol.for("react.consumer"), $t = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), et = Symbol.for("react.suspense"), ut = Symbol.for("react.suspense_list"), zt = Symbol.for("react.memo"), xt = Symbol.for("react.lazy"), ae = Symbol.for("react.activity"), dt = Symbol.for("react.legacy_hidden"), G = Symbol.for("react.memo_cache_sentinel"), g = Symbol.for("react.view_transition"), U = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function k(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var pt = Symbol.for("react.client.reference");
  function mt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === pt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case It:
        return "Fragment";
      case Jt:
        return "Profiler";
      case ue:
        return "StrictMode";
      case et:
        return "Suspense";
      case ut:
        return "SuspenseList";
      case ae:
        return "Activity";
      case g:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Ut:
          return "Portal";
        case $t:
          return t.displayName || "Context";
        case fa:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case zt:
          return e = t.displayName || null, e !== null ? e : mt(t.type) || "Memo";
        case xt:
          e = t._payload, t = t._init;
          try {
            return mt(t(e));
          } catch {
          }
      }
    return null;
  }
  var St = Array.isArray, K = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Xe = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Zl = [], Oa = -1;
  function Ze(t) {
    return { current: t };
  }
  function le(t) {
    0 > Oa || (t.current = Zl[Oa], Zl[Oa] = null, Oa--);
  }
  function Ot(t, e) {
    Oa++, Zl[Oa] = t.current, t.current = e;
  }
  var Ke = Ze(null), Va = Ze(null), da = Ze(null), pl = Ze(null);
  function Kl(t, e) {
    switch (Ot(da, e), Ot(Va, t), Ot(Ke, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? eh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = eh(e), t = ah(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    le(Ke), Ot(Ke, t);
  }
  function ka() {
    le(Ke), le(Va), le(da);
  }
  function ki(t) {
    var e = t.memoizedState;
    e !== null && (Hi._currentValue = e.memoizedState, Ot(pl, t)), e = Ke.current;
    var a = ah(e, t.type);
    e !== a && (Ot(Va, t), Ot(Ke, a));
  }
  function Jl(t) {
    Va.current === t && (le(Ke), le(Va)), pl.current === t && (le(pl), Hi._currentValue = Xe);
  }
  var Qi, Xi;
  function ma(t) {
    if (Qi === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        Qi = e && e[1] || "", Xi = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qi + t + Xi;
  }
  var Zi = !1;
  function Ki(t, e) {
    if (!t || Zi) return "";
    Zi = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var _ = function() {
                throw Error();
              };
              if (Object.defineProperty(_.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(_, []);
                } catch (L) {
                  var y = L;
                }
                Reflect.construct(t, [], _);
              } else {
                try {
                  _.call();
                } catch (L) {
                  y = L;
                }
                _ = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), _ = !0, new t();
                } finally {
                  _ && (C !== void 0 ? Object.defineProperty(t.prototype, "props", C) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                y = L;
              }
              (_ = t()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (L) {
            if (L && y && typeof L.stack == "string")
              return [L.stack, y.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = l.DetermineComponentFrameRoot(), u = n[0], s = n[1];
      if (u && s) {
        var m = u.split(`
`), S = s.split(`
`);
        for (i = l = 0; l < m.length && !m[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; i < S.length && !S[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (l === m.length || i === S.length)
          for (l = m.length - 1, i = S.length - 1; 1 <= l && 0 <= i && m[l] !== S[i]; )
            i--;
        for (; 1 <= l && 0 <= i; l--, i--)
          if (m[l] !== S[i]) {
            if (l !== 1 || i !== 1)
              do
                if (l--, i--, 0 > i || m[l] !== S[i]) {
                  var A = `
` + m[l].replace(" at new ", " at ");
                  return t.displayName && A.includes("<anonymous>") && (A = A.replace("<anonymous>", t.displayName)), A;
                }
              while (1 <= l && 0 <= i);
            break;
          }
      }
    } finally {
      Zi = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? ma(a) : "";
  }
  function zc(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ma(t.type);
      case 16:
        return ma("Lazy");
      case 13:
        return t.child !== e && e !== null ? ma("Suspense Fallback") : ma("Suspense");
      case 19:
        return ma("SuspenseList");
      case 0:
      case 15:
        return Ki(t.type, !1);
      case 11:
        return Ki(t.type.render, !1);
      case 1:
        return Ki(t.type, !0);
      case 31:
        return ma("Activity");
      case 30:
        return ma("ViewTransition");
      default:
        return "";
    }
  }
  function $l(t) {
    try {
      var e = "", a = null;
      do
        e += zc(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var yl = Object.prototype.hasOwnProperty, Ji = c.unstable_scheduleCallback, $i = c.unstable_cancelCallback, ia = c.unstable_shouldYield, Wn = c.unstable_requestPaint, xe = c.unstable_now, N = c.unstable_getCurrentPriorityLevel, H = c.unstable_ImmediatePriority, J = c.unstable_UserBlockingPriority, lt = c.unstable_NormalPriority, At = c.unstable_LowPriority, Lt = c.unstable_IdlePriority, Ne = c.log, _c = c.unstable_setDisableYieldValue, Fi = null, Ue = null;
  function Qa(t) {
    if (typeof Ne == "function" && _c(t), Ue && typeof Ue.setStrictMode == "function")
      try {
        Ue.setStrictMode(Fi, t);
      } catch {
      }
  }
  var Be = Math.clz32 ? Math.clz32 : Bb, Db = Math.log, Ub = Math.LN2;
  function Bb(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Db(t) / Ub | 0) | 0;
  }
  var Pn = 256, tu = 262144, eu = 4194304;
  function xl(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function au(t, e, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var i = 0, n = t.suspendedLanes, u = t.pingedLanes;
    t = t.warmLanes;
    var s = l & 134217727;
    return s !== 0 ? (l = s & ~n, l !== 0 ? i = xl(l) : (u &= s, u !== 0 ? i = xl(u) : a || (a = s & ~t, a !== 0 && (i = xl(a))))) : (s = l & ~n, s !== 0 ? i = xl(s) : u !== 0 ? i = xl(u) : a || (a = l & ~t, a !== 0 && (i = xl(a)))), i === 0 ? 0 : e !== 0 && e !== i && (e & n) === 0 && (n = i & -i, a = e & -e, n >= a || n === 32 && (a & 4194048) !== 0) ? e : i;
  }
  function Ii(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Oo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var l = 31 - Be(a), i = 1 << l;
        e |= t[l], a &= ~i;
      }
    return e;
  }
  function Hb(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ao() {
    var t = eu;
    return eu <<= 1, (eu & 62914560) === 0 && (eu = 4194304), t;
  }
  function Rc(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function Wi(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Gb(t, e, a, l, i, n) {
    var u = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var s = t.entanglements, m = t.expirationTimes, S = t.hiddenUpdates;
    for (a = u & ~a; 0 < a; ) {
      var A = 31 - Be(a), _ = 1 << A;
      s[A] = 0, m[A] = -1;
      var y = S[A];
      if (y !== null)
        for (S[A] = null, A = 0; A < y.length; A++) {
          var C = y[A];
          C !== null && (C.lane &= -536870913);
        }
      a &= ~_;
    }
    l !== 0 && jo(t, l, 0), n !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(u & ~e));
  }
  function jo(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - Be(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function zo(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var l = 31 - Be(a), i = 1 << l;
      i & e | t[l] & e && (t[l] |= e), a &= ~i;
    }
  }
  function _o(t, e) {
    var a = e & -e;
    return a = (a & 42) !== 0 ? 1 : Mc(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
  }
  function Mc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function wc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ro() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Lh(t.type));
  }
  function Mo(t, e) {
    var a = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = a;
    }
  }
  var Aa = Math.random().toString(36).slice(2), fe = "__reactFiber$" + Aa, Oe = "__reactProps$" + Aa, Fl = "__reactContainer$" + Aa, wo = "__reactEvents$" + Aa, Lb = "__reactListeners$" + Aa, qb = "__reactHandles$" + Aa, Do = "__reactResources$" + Aa, Pi = "__reactMarker$" + Aa, lu = "__reactLoad$" + Aa;
  function iu(t) {
    delete t[fe], delete t[Oe], delete t[Lb], delete t[qb];
  }
  function Sl(t) {
    var e;
    if (e = t[fe]) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[Fl] || a[fe]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = yh(t); t !== null; ) {
            if (a = t[fe]) return a;
            t = yh(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function Il(t) {
    if (t = t[fe] || t[Fl]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function tn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Wl(t) {
    var e = t[Do];
    return e || (e = t[Do] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ce(t) {
    t[Pi] = !0;
  }
  function Uo(t) {
    t[lu] = void 0;
  }
  var Bo = /* @__PURE__ */ new Set(), Ho = {};
  function Tl(t, e) {
    Pl(t, e), Pl(t + "Capture", e);
  }
  function Pl(t, e) {
    for (Ho[t] = e, t = 0; t < e.length; t++)
      Bo.add(e[t]);
  }
  var Yb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Go = {}, Lo = {};
  function Vb(t) {
    return yl.call(Lo, t) ? !0 : yl.call(Go, t) ? !1 : Yb.test(t) ? Lo[t] = !0 : (Go[t] = !0, !1);
  }
  var Ct = !1;
  function qo() {
    var t = Ct;
    return Ct = !1, t;
  }
  function nu(t, e, a) {
    if (Vb(e))
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, a);
      }
  }
  function uu(t, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, a);
    }
  }
  function ja(t, e, a, l) {
    if (l === null) t.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(e, a, l);
    }
  }
  function He(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Yo(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function kb(t, e, a) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var i = l.get, n = l.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(u) {
          a = "" + u, n.call(this, u);
        }
      }), Object.defineProperty(t, e, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(u) {
          a = "" + u;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Dc(t) {
    if (!t._valueTracker) {
      var e = Yo(t) ? "checked" : "value";
      t._valueTracker = kb(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Vo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(), l = "";
    return t && (l = Yo(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1;
  }
  var Qb = /[\n"\\]/g;
  function Je(t) {
    return t.replace(
      Qb,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Uc(t, e, a, l, i, n, u, s) {
    t.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? t.type = u : t.removeAttribute("type"), e != null ? u === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + He(e)) : t.value !== "" + He(e) && (t.value = "" + He(e)) : u !== "submit" && u !== "reset" || t.removeAttribute("value"), e != null ? u === "number" && t.value == e ? Bc(t, He(t.value)) : Bc(t, He(e)) : a != null ? Bc(t, He(a)) : l != null && t.removeAttribute("value"), i == null && n != null && (t.defaultChecked = !!n), i != null && (t.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + He(s) : t.removeAttribute("name");
  }
  function ko(t, e, a, l, i, n, u, s) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), e != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || e != null)) {
        Dc(t);
        return;
      }
      a = a != null ? "" + He(a) : "", e = e != null ? "" + He(e) : a, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = s ? t.checked : !!l, t.defaultChecked = !!l, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.name = u), Dc(t);
  }
  function Bc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function ti(t, e, a, l) {
    if (t = t.options, e) {
      e = {};
      for (var i = 0; i < a.length; i++)
        e["$" + a[i]] = !0;
      for (a = 0; a < t.length; a++)
        i = e.hasOwnProperty("$" + t[a].value), t[a].selected !== i && (t[a].selected = i), i && l && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + He(a), e = null, i = 0; i < t.length; i++) {
        if (t[i].value === a) {
          t[i].selected = !0, l && (t[i].defaultSelected = !0);
          return;
        }
        e !== null || t[i].disabled || (e = t[i]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Qo(t, e, a) {
    if (e != null && (e = "" + He(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + He(a) : "";
  }
  function Xo(t, e, a, l) {
    if (e == null) {
      if (l != null) {
        if (a != null) throw Error(r(92));
        if (St(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), e = a;
    }
    a = He(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), Dc(t);
  }
  function ei(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Xb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Zo(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || Xb.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function Ko(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", Ct = !0);
      for (var i in e)
        l = e[i], e.hasOwnProperty(i) && a[i] !== l && (Zo(t, i, l), Ct = !0);
    } else
      for (var n in e)
        e.hasOwnProperty(n) && Zo(t, n, e[n]);
  }
  function Hc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Zb = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Kb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function cu(t) {
    return Kb.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ha() {
  }
  var Gc = null;
  function Lc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ai = null, li = null;
  function Jo(t) {
    var e = Il(t);
    if (e && (t = e.stateNode)) {
      var a = t[Oe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Uc(
            t,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), e = a.name, a.type === "radio" && e != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Je(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < a.length; e++) {
              var l = a[e];
              if (l !== t && l.form === t.form) {
                var i = l[Oe] || null;
                if (!i) throw Error(r(90));
                Uc(
                  l,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (e = 0; e < a.length; e++)
              l = a[e], l.form === t.form && Vo(l);
          }
          break t;
        case "textarea":
          Qo(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && ti(t, !!a.multiple, e, !1);
      }
    }
  }
  var qc = !1;
  function $o(t, e, a) {
    if (qc) return t(e, a);
    qc = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (qc = !1, (ai !== null || li !== null) && (cc(), ai && (e = ai, t = li, li = ai = null, Jo(e), t)))
        for (e = 0; e < t.length; e++) Jo(t[e]);
    }
  }
  function en(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[Oe] || null;
    if (l === null) return null;
    a = l[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function")
      throw Error(
        r(231, e, typeof a)
      );
    return a;
  }
  var za = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Yc = !1;
  if (za)
    try {
      var an = {};
      Object.defineProperty(an, "passive", {
        get: function() {
          Yc = !0;
        }
      }), window.addEventListener("test", an, an), window.removeEventListener("test", an, an);
    } catch {
      Yc = !1;
    }
  var Xa = null, Vc = null, su = null;
  function Fo() {
    if (su) return su;
    var t, e = Vc, a = e.length, l, i = "value" in Xa ? Xa.value : Xa.textContent, n = i.length;
    for (t = 0; t < a && e[t] === i[t]; t++) ;
    var u = a - t;
    for (l = 1; l <= u && e[a - l] === i[n - l]; l++) ;
    return su = i.slice(t, 1 < l ? 1 - l : void 0);
  }
  function ru(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ou() {
    return !0;
  }
  function Io() {
    return !1;
  }
  function Se(t) {
    function e(a, l, i, n, u) {
      this._reactName = a, this._targetInst = i, this.type = l, this.nativeEvent = n, this.target = u, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (a = t[s], this[s] = a ? a(n) : n[s]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? ou : Io, this.isPropagationStopped = Io, this;
    }
    return Z(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = ou);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = ou);
      },
      persist: function() {
      },
      isPersistent: ou
    }), e;
  }
  var Za = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, fu = Se(Za), ln = Z({}, Za, { view: 0, detail: 0 }), Jb = Se(ln), kc, Qc, nn, du = Z({}, ln, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Zc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== nn && (nn && t.type === "mousemove" ? (kc = t.screenX - nn.screenX, Qc = t.screenY - nn.screenY) : Qc = kc = 0, nn = t), kc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Qc;
    }
  }), Wo = Se(du), $b = Z({}, du, { dataTransfer: 0 }), Fb = Se($b), Ib = Z({}, ln, { relatedTarget: 0 }), Xc = Se(Ib), Wb = Z({}, Za, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Pb = Se(Wb), tv = Z({}, Za, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), ev = Se(tv), av = Z({}, Za, { data: 0 }), Po = Se(av), lv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, iv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, nv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function uv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = nv[t]) ? !!e[t] : !1;
  }
  function Zc() {
    return uv;
  }
  var cv = Z({}, ln, {
    key: function(t) {
      if (t.key) {
        var e = lv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = ru(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? iv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Zc,
    charCode: function(t) {
      return t.type === "keypress" ? ru(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? ru(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), sv = Se(cv), rv = Z({}, du, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), tf = Se(rv), ov = Z({}, Za, { submitter: 0 }), fv = Se(ov), dv = Z({}, ln, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Zc
  }), mv = Se(dv), hv = Z({}, Za, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), bv = Se(hv), vv = Z({}, du, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), gv = Se(vv), pv = Z({}, Za, {
    newState: 0,
    oldState: 0,
    source: 0
  }), yv = Se(pv), xv = [9, 13, 27, 32], Kc = za && "CompositionEvent" in window, un = null;
  za && "documentMode" in document && (un = document.documentMode);
  var Sv = za && "TextEvent" in window && !un, ef = za && (!Kc || un && 8 < un && 11 >= un), af = " ", lf = !1;
  function nf(t, e) {
    switch (t) {
      case "keyup":
        return xv.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function uf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ii = !1;
  function Tv(t, e) {
    switch (t) {
      case "compositionend":
        return uf(e);
      case "keypress":
        return e.which !== 32 ? null : (lf = !0, af);
      case "textInput":
        return t = e.data, t === af && lf ? null : t;
      default:
        return null;
    }
  }
  function Cv(t, e) {
    if (ii)
      return t === "compositionend" || !Kc && nf(t, e) ? (t = Fo(), su = Vc = Xa = null, ii = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return ef && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Ev = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function cf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Ev[t.type] : e === "textarea";
  }
  function sf(t, e, a, l) {
    ai ? li ? li.push(l) : li = [l] : ai = l, e = mc(e, "onChange"), 0 < e.length && (a = new fu(
      "onChange",
      "change",
      null,
      a,
      l
    ), t.push({ event: a, listeners: e }));
  }
  var cn = null, sn = null;
  function Nv(t) {
    $m(t, 0);
  }
  function mu(t) {
    var e = tn(t);
    if (Vo(e)) return t;
  }
  function rf(t, e) {
    if (t === "change") return e;
  }
  var of = !1;
  if (za) {
    var Jc;
    if (za) {
      var $c = "oninput" in document;
      if (!$c) {
        var ff = document.createElement("div");
        ff.setAttribute("oninput", "return;"), $c = typeof ff.oninput == "function";
      }
      Jc = $c;
    } else Jc = !1;
    of = Jc && (!document.documentMode || 9 < document.documentMode);
  }
  function df() {
    cn && (cn.detachEvent("onpropertychange", mf), sn = cn = null);
  }
  function mf(t) {
    if (t.propertyName === "value" && mu(sn)) {
      var e = [];
      sf(
        e,
        sn,
        t,
        Lc(t)
      ), $o(Nv, e);
    }
  }
  function Ov(t, e, a) {
    t === "focusin" ? (df(), cn = e, sn = a, cn.attachEvent("onpropertychange", mf)) : t === "focusout" && df();
  }
  function Av(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return mu(sn);
  }
  function jv(t, e) {
    if (t === "click") return mu(e);
  }
  function zv(t, e) {
    if (t === "input" || t === "change")
      return mu(e);
  }
  function _v(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ge = typeof Object.is == "function" ? Object.is : _v;
  function rn(t, e) {
    if (Ge(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var a = Object.keys(t), l = Object.keys(e);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var i = a[l];
      if (!yl.call(e, i) || !Ge(t[i], e[i]))
        return !1;
    }
    return !0;
  }
  function Fc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function hf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function bf(t, e) {
    var a = hf(t);
    t = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = t + a.textContent.length, t <= e && l >= e)
          return { node: a, offset: e - t };
        t = l;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = hf(a);
    }
  }
  function vf(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? vf(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function gf(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Fc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = Fc(t.document);
    }
    return e;
  }
  function Ic(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Rv = za && "documentMode" in document && 11 >= document.documentMode, ni = null, Wc = null, on = null, Pc = !1;
  function pf(t, e, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Pc || ni == null || ni !== Fc(l) || (l = ni, "selectionStart" in l && Ic(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), on && rn(on, l) || (on = l, l = mc(Wc, "onSelect"), 0 < l.length && (e = new fu(
      "onSelect",
      "select",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }), e.target = ni)));
  }
  function Cl(t, e) {
    var a = {};
    return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
  }
  var ci = {
    animationend: Cl("Animation", "AnimationEnd"),
    animationiteration: Cl("Animation", "AnimationIteration"),
    animationstart: Cl("Animation", "AnimationStart"),
    transitionrun: Cl("Transition", "TransitionRun"),
    transitionstart: Cl("Transition", "TransitionStart"),
    transitioncancel: Cl("Transition", "TransitionCancel"),
    transitionend: Cl("Transition", "TransitionEnd")
  }, ts = {}, yf = {};
  za && (yf = document.createElement("div").style, "AnimationEvent" in window || (delete ci.animationend.animation, delete ci.animationiteration.animation, delete ci.animationstart.animation), "TransitionEvent" in window || delete ci.transitionend.transition);
  function El(t) {
    if (ts[t]) return ts[t];
    if (!ci[t]) return t;
    var e = ci[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in yf)
        return ts[t] = e[a];
    return t;
  }
  var xf = El("animationend"), Sf = El("animationiteration"), Tf = El("animationstart"), Mv = El("transitionrun"), wv = El("transitionstart"), Dv = El("transitioncancel"), Cf = El("transitionend"), Ef = /* @__PURE__ */ new Map(), es = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  es.push("scrollEnd");
  function na(t, e) {
    Ef.set(t, e), Tl(e, [t]);
  }
  var Uv = 0;
  function _a(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = ra.identifierPrefix;
    var a = Uv++;
    return t = "_" + t + "t_" + a.toString(32) + "_", e.autoName = t;
  }
  function Nf(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, a = Ai;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = t[a[l]];
        if (i != null) {
          if (i === "none") return "none";
          e = e == null ? i : e + (" " + i);
        }
      }
    return e ?? t.default;
  }
  function Ra(t, e) {
    return t = Nf(t), e = Nf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var hu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, $e = [], si = 0, as = 0;
  function bu() {
    for (var t = si, e = as = si = 0; e < t; ) {
      var a = $e[e];
      $e[e++] = null;
      var l = $e[e];
      $e[e++] = null;
      var i = $e[e];
      $e[e++] = null;
      var n = $e[e];
      if ($e[e++] = null, l !== null && i !== null) {
        var u = l.pending;
        u === null ? i.next = i : (i.next = u.next, u.next = i), l.pending = i;
      }
      n !== 0 && Of(a, i, n);
    }
  }
  function vu(t, e, a, l) {
    $e[si++] = t, $e[si++] = e, $e[si++] = a, $e[si++] = l, as |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function ls(t, e, a, l) {
    return vu(t, e, a, l), gu(t);
  }
  function Nl(t, e) {
    return vu(t, null, null, e), gu(t);
  }
  function Of(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var i = !1, n = t.return; n !== null; )
      n.childLanes |= a, l = n.alternate, l !== null && (l.childLanes |= a), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (i = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, i && e !== null && (i = 31 - Be(a), t = n.hiddenUpdates, l = t[i], l === null ? t[i] = [e] : l.push(e), e.lane = a | 536870912), n) : null;
  }
  function gu(t) {
    if (50 < Mn)
      throw Mn = 0, uc = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ri = {};
  function Bv(t, e, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ae(t, e, a, l) {
    return new Bv(t, e, a, l);
  }
  function is(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Ma(t, e) {
    var a = t.alternate;
    return a === null ? (a = Ae(
      t.tag,
      e,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 1206910976, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function Af(t, e) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function pu(t, e, a, l, i, n) {
    var u = 0;
    if (l = t, typeof l == "function") is(l) && (u = 1);
    else if (typeof l == "string")
      u = og(
        t,
        a,
        Ke.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case ae:
          return t = Ae(31, a, e, i), t.elementType = ae, t.lanes = n, t;
        case It:
          return Ol(a.children, i, n, e);
        case ue:
          u = 8, i |= 24;
          break;
        case Jt:
          return t = Ae(12, a, e, i | 2), t.elementType = Jt, t.lanes = n, t;
        case et:
          return t = Ae(13, a, e, i), t.elementType = et, t.lanes = n, t;
        case ut:
          return t = Ae(19, a, e, i), t.elementType = ut, t.lanes = n, t;
        case dt:
        case g:
          return t = i | 32, t = Ae(30, a, e, t), t.elementType = g, t.lanes = n, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case $t:
                u = 10;
                break t;
              case fa:
                u = 9;
                break t;
              case Y:
                u = 11;
                break t;
              case zt:
                u = 14;
                break t;
              case xt:
                u = 16, l = null;
                break t;
            }
          u = 29, a = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return e = Ae(u, a, e, i), e.elementType = t, e.type = l, e.lanes = n, e;
  }
  function Ol(t, e, a, l) {
    return t = Ae(7, t, l, e), t.lanes = a, t;
  }
  function ns(t, e, a) {
    return t = Ae(6, t, null, e), t.lanes = a, t;
  }
  function jf(t) {
    var e = Ae(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function us(t, e, a) {
    return e = Ae(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = a, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var zf = /* @__PURE__ */ new WeakMap();
  function Fe(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = zf.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: $l(e)
      }, zf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: $l(e)
    };
  }
  var oi = [], fi = 0, yu = null, fn = 0, Ie = [], We = 0, Ka = null, ba = 1, va = "";
  function wa(t, e) {
    oi[fi++] = fn, oi[fi++] = yu, yu = t, fn = e;
  }
  function _f(t, e, a) {
    Ie[We++] = ba, Ie[We++] = va, Ie[We++] = Ka, Ka = t;
    var l = ba;
    t = va;
    var i = 32 - Be(l) - 1;
    l &= ~(1 << i), a += 1;
    var n = 32 - Be(e) + i;
    if (30 < n) {
      var u = i - i % 5;
      n = (l & (1 << u) - 1).toString(32), l >>= u, i -= u, ba = 1 << 32 - Be(e) + i | a << i | l, va = n + t;
    } else
      ba = 1 << n | a << i | l, va = t;
  }
  function xu(t) {
    t.return !== null && (wa(t, 1), _f(t, 1, 0));
  }
  function cs(t) {
    for (; t === yu; )
      yu = oi[--fi], oi[fi] = null, fn = oi[--fi], oi[fi] = null;
    for (; t === Ka; )
      Ka = Ie[--We], Ie[We] = null, va = Ie[--We], Ie[We] = null, ba = Ie[--We], Ie[We] = null;
  }
  function Rf(t, e) {
    Ie[We++] = ba, Ie[We++] = va, Ie[We++] = Ka, ba = e.id, va = e.overflow, Ka = t;
  }
  var se = null, Ht = null, ft = !1, Ja = null, Pe = !1, ss = Error(r(519));
  function $a(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw dn(Fe(e, t)), ss;
  }
  function Mf(t) {
    var e = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (e[fe] = t, e[Oe] = l, a) {
      case "dialog":
        bt("cancel", e), bt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        bt("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Dn.length; a++)
          bt(Dn[a], e);
        break;
      case "source":
        bt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        bt("error", e), bt("load", e);
        break;
      case "details":
        bt("toggle", e);
        break;
      case "input":
        bt("invalid", e), ko(
          e,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        bt("invalid", e);
        break;
      case "textarea":
        bt("invalid", e), Xo(e, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || Pm(e.textContent, a) ? (l.popover != null && (bt("beforetoggle", e), bt("toggle", e)), l.onScroll != null && bt("scroll", e), l.onScrollEnd != null && bt("scrollend", e), l.onClick != null && (e.onclick = ha), e = !0) : e = !1, e || $a(t, !0);
  }
  function Su(t) {
    for (se = t.return; se; )
      switch (se.tag) {
        case 5:
        case 31:
        case 13:
          Pe = !1;
          return;
        case 27:
        case 3:
          Pe = !0;
          return;
        default:
          se = se.return;
      }
  }
  function di(t) {
    if (t !== se) return !1;
    if (!ft) return Su(t), ft = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || Gr(t.type, t.memoizedProps)), a = !a), a && Ht && $a(t), Su(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Ht = ph(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Ht = ph(t);
    } else
      e === 27 ? (e = Ht, fl(t.type) ? (t = Kr, Kr = null, Ht = t) : Ht = e) : Ht = se ? ea(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Al() {
    Ht = se = null, ft = !1;
  }
  function rs() {
    var t = Ja;
    return t !== null && (_e === null ? _e = t : _e.push.apply(
      _e,
      t
    ), Ja = null), t;
  }
  function dn(t) {
    Ja === null ? Ja = [t] : Ja.push(t);
  }
  var os = Ze(null), jl = null, Da = null;
  function Fa(t, e, a) {
    Ot(os, e._currentValue), e._currentValue = a;
  }
  function Ua(t) {
    t._currentValue = os.current, le(os);
  }
  function Tu(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function fs(t, e, a, l) {
    var i = t.child;
    for (i !== null && (i.return = t); i !== null; ) {
      var n = i.dependencies;
      if (n !== null) {
        var u = i.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var s = n;
          n = i;
          for (var m = 0; m < e.length; m++)
            if (s.context === e[m]) {
              n.lanes |= a, s = n.alternate, s !== null && (s.lanes |= a), Tu(
                n.return,
                a,
                t
              ), l || (u = null);
              break t;
            }
          n = s.next;
        }
      } else if (i.tag === 18) {
        if (u = i.return, u === null) throw Error(r(341));
        u.lanes |= a, n = u.alternate, n !== null && (n.lanes |= a), Tu(u, a, t), u = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= a, u = i.alternate, u !== null && (u.lanes |= a), Tu(
          i.return,
          a,
          t
        ), u = i.child, u = u !== null ? u.sibling : null) : u = i.child;
      if (u !== null) u.return = i;
      else
        for (u = i; u !== null; ) {
          if (u === t) {
            u = null;
            break;
          }
          if (i = u.sibling, i !== null) {
            i.return = u.return, u = i;
            break;
          }
          u = u.return;
        }
      i = u;
    }
  }
  function zl(t, e, a, l) {
    t = null;
    for (var i = e, n = !1; i !== null; ) {
      if (!n) {
        if ((i.flags & 524288) !== 0) n = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var u = i.alternate;
        if (u === null) throw Error(r(387));
        if (u = u.memoizedProps, u !== null) {
          var s = i.type;
          Ge(i.pendingProps.value, u.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (i === pl.current) {
        if (u = i.alternate, u === null) throw Error(r(387));
        u.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(Hi) : t = [Hi]);
      }
      i = i.return;
    }
    return t !== null && fs(
      e,
      t,
      a,
      l
    ), e.flags |= 262144, t !== null;
  }
  function Cu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ge(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function _l(t) {
    jl = t, Da = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function de(t) {
    return wf(jl, t);
  }
  function Eu(t, e) {
    return jl === null && _l(t), wf(t, e);
  }
  function wf(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, Da === null) {
      if (t === null) throw Error(r(308));
      Da = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Da = Da.next = e;
    return a;
  }
  var Hv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(a) {
        return a();
      });
    };
  }, Gv = c.unstable_scheduleCallback, Lv = c.unstable_NormalPriority, Wt = {
    $$typeof: $t,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ds() {
    return {
      controller: new Hv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function mn(t) {
    t.refCount--, t.refCount === 0 && Gv(Lv, function() {
      t.controller.abort();
    });
  }
  function Df(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (a === null && (a = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var hn = null;
  function qv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var bn = null, ms = 0, Rl = 0, mi = null;
  function Yv(t, e) {
    if (bn === null) {
      var a = bn = [];
      ms = 0, Rl = zr(), mi = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return ms++, e.then(Uf, Uf), e;
  }
  function Uf() {
    if (--ms === 0 && (hn = null, bn !== null)) {
      mi !== null && (mi.status = "fulfilled");
      var t = bn;
      bn = null, Rl = 0, mi = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Vv(t, e) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        a.push(i);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = e;
        for (var i = 0; i < a.length; i++) (0, a[i])(e);
      },
      function(i) {
        for (l.status = "rejected", l.reason = i, i = 0; i < a.length; i++)
          (0, a[i])(void 0);
      }
    ), l;
  }
  var Bf = K.S;
  K.S = function(t, e) {
    if (jm = xe(), typeof e == "object" && e !== null && typeof e.then == "function" && Yv(t, e), hn !== null)
      for (var a = Ri; a !== null; )
        Df(a, hn), a = a.next;
    if (a = t.types, a !== null) {
      for (var l = Ri; l !== null; )
        Df(l, a), l = l.next;
      if (Rl !== 0) {
        l = hn, l === null && (l = hn = []);
        for (var i = 0; i < a.length; i++) {
          var n = a[i];
          l.indexOf(n) === -1 && l.push(n);
        }
      }
    }
    Bf !== null && Bf(t, e);
  };
  var Ml = Ze(null);
  function hs() {
    var t = Ml.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function Nu(t, e) {
    e === null ? Ot(Ml, Ml.current) : Ot(Ml, e.pool);
  }
  function Hf() {
    var t = hs();
    return t === null ? null : { parent: Wt._currentValue, pool: t };
  }
  var hi = Error(r(460)), bs = Error(r(474)), Ou = Error(r(542)), Au = { then: function() {
  } };
  function Gf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Lf(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(ha, ha), e = a), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Yf(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ha, ha);
        else {
          if (t = Bt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = e, t.status = "pending", t.then(
            function(l) {
              if (e.status === "pending") {
                var i = e;
                i.status = "fulfilled", i.value = l;
              }
            },
            function(l) {
              if (e.status === "pending") {
                var i = e;
                i.status = "rejected", i.reason = l;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Yf(t), t;
        }
        throw Dl = e, hi;
    }
  }
  function wl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Dl = a, hi) : a;
    }
  }
  var Dl = null;
  function qf() {
    if (Dl === null) throw Error(r(459));
    var t = Dl;
    return Dl = null, t;
  }
  function Yf(t) {
    if (t === hi || t === Ou)
      throw Error(r(483));
  }
  var bi = null, vn = 0;
  function ju(t) {
    var e = vn;
    return vn += 1, bi === null && (bi = []), Lf(bi, t, e);
  }
  function Ia(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function zu(t, e) {
    throw e.$$typeof === nt ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Vf(t) {
    function e(x, h) {
      if (t) {
        var T = x.deletions;
        T === null ? (x.deletions = [h], x.flags |= 16) : T.push(h);
      }
    }
    function a(x, h) {
      if (!t) return null;
      for (; h !== null; )
        e(x, h), h = h.sibling;
      return null;
    }
    function l(x) {
      for (var h = /* @__PURE__ */ new Map(); x !== null; )
        x.key === null ? h.set(x.index, x) : h.set(x.key, x), x = x.sibling;
      return h;
    }
    function i(x, h) {
      return x = Ma(x, h), x.index = 0, x.sibling = null, x;
    }
    function n(x, h, T) {
      return x.index = T, t ? (T = x.alternate, T !== null ? (T = T.index, T < h ? (x.flags |= 2, h) : T) : (x.flags |= 134217730, h)) : (x.flags |= 1048576, h);
    }
    function u(x) {
      return t && x.alternate === null && (x.flags |= 134217730), x;
    }
    function s(x, h, T, z) {
      return h === null || h.tag !== 6 ? (h = ns(T, x.mode, z), h.return = x, h) : (h = i(h, T), h.return = x, h);
    }
    function m(x, h, T, z) {
      var Q = T.type;
      return Q === It ? (x = A(
        x,
        h,
        T.props.children,
        z,
        T.key
      ), Ia(x, T), x) : h !== null && (h.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === xt && wl(Q) === h.type) ? (h = i(h, T.props), Ia(h, T), h.return = x, h) : (h = pu(
        T.type,
        T.key,
        T.props,
        null,
        x.mode,
        z
      ), Ia(h, T), h.return = x, h);
    }
    function S(x, h, T, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== T.containerInfo || h.stateNode.implementation !== T.implementation ? (h = us(T, x.mode, z), h.return = x, h) : (h = i(h, T.children || []), h.return = x, h);
    }
    function A(x, h, T, z, Q) {
      return h === null || h.tag !== 7 ? (h = Ol(
        T,
        x.mode,
        z,
        Q
      ), h.return = x, h) : (h = i(h, T), h.return = x, h);
    }
    function _(x, h, T) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = ns(
          "" + h,
          x.mode,
          T
        ), h.return = x, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Vt:
            return T = pu(
              h.type,
              h.key,
              h.props,
              null,
              x.mode,
              T
            ), Ia(T, h), T.return = x, T;
          case Ut:
            return h = us(
              h,
              x.mode,
              T
            ), h.return = x, h;
          case xt:
            return h = wl(h), _(x, h, T);
        }
        if (St(h) || k(h))
          return h = Ol(
            h,
            x.mode,
            T,
            null
          ), h.return = x, h;
        if (typeof h.then == "function")
          return _(x, ju(h), T);
        if (h.$$typeof === $t)
          return _(
            x,
            Eu(x, h),
            T
          );
        zu(x, h);
      }
      return null;
    }
    function y(x, h, T, z) {
      var Q = h !== null ? h.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return Q !== null ? null : s(x, h, "" + T, z);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Vt:
            return T.key === Q ? m(x, h, T, z) : null;
          case Ut:
            return T.key === Q ? S(x, h, T, z) : null;
          case xt:
            return T = wl(T), y(x, h, T, z);
        }
        if (St(T) || k(T))
          return Q !== null ? null : A(x, h, T, z, null);
        if (typeof T.then == "function")
          return y(
            x,
            h,
            ju(T),
            z
          );
        if (T.$$typeof === $t)
          return y(
            x,
            h,
            Eu(x, T),
            z
          );
        zu(x, T);
      }
      return null;
    }
    function C(x, h, T, z, Q) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return x = x.get(T) || null, s(h, x, "" + z, Q);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Vt:
            return x = x.get(
              z.key === null ? T : z.key
            ) || null, m(h, x, z, Q);
          case Ut:
            return x = x.get(
              z.key === null ? T : z.key
            ) || null, S(h, x, z, Q);
          case xt:
            return z = wl(z), C(
              x,
              h,
              T,
              z,
              Q
            );
        }
        if (St(z) || k(z))
          return x = x.get(T) || null, A(h, x, z, Q, null);
        if (typeof z.then == "function")
          return C(
            x,
            h,
            T,
            ju(z),
            Q
          );
        if (z.$$typeof === $t)
          return C(
            x,
            h,
            T,
            Eu(h, z),
            Q
          );
        zu(h, z);
      }
      return null;
    }
    function L(x, h, T, z) {
      for (var Q = null, gt = null, W = h, it = h = 0, ee = null; W !== null && it < T.length; it++) {
        W.index > it ? (ee = W, W = null) : ee = W.sibling;
        var yt = y(
          x,
          W,
          T[it],
          z
        );
        if (yt === null) {
          W === null && (W = ee);
          break;
        }
        t && W && yt.alternate === null && e(x, W), h = n(yt, h, it), gt === null ? Q = yt : gt.sibling = yt, gt = yt, W = ee;
      }
      if (it === T.length)
        return a(x, W), ft && wa(x, it), Q;
      if (W === null) {
        for (; it < T.length; it++)
          W = _(x, T[it], z), W !== null && (h = n(
            W,
            h,
            it
          ), gt === null ? Q = W : gt.sibling = W, gt = W);
        return ft && wa(x, it), Q;
      }
      for (W = l(W); it < T.length; it++)
        ee = C(
          W,
          x,
          it,
          T[it],
          z
        ), ee !== null && (t && (yt = ee.alternate, yt !== null && W.delete(yt.key === null ? it : yt.key)), h = n(
          ee,
          h,
          it
        ), gt === null ? Q = ee : gt.sibling = ee, gt = ee);
      return t && W.forEach(function(vl) {
        return e(x, vl);
      }), ft && wa(x, it), Q;
    }
    function X(x, h, T, z) {
      if (T == null) throw Error(r(151));
      for (var Q = null, gt = null, W = h, it = h = 0, ee = null, yt = T.next(); W !== null && !yt.done; it++, yt = T.next()) {
        W.index > it ? (ee = W, W = null) : ee = W.sibling;
        var vl = y(x, W, yt.value, z);
        if (vl === null) {
          W === null && (W = ee);
          break;
        }
        t && W && vl.alternate === null && e(x, W), h = n(vl, h, it), gt === null ? Q = vl : gt.sibling = vl, gt = vl, W = ee;
      }
      if (yt.done)
        return a(x, W), ft && wa(x, it), Q;
      if (W === null) {
        for (; !yt.done; it++, yt = T.next())
          yt = _(x, yt.value, z), yt !== null && (h = n(yt, h, it), gt === null ? Q = yt : gt.sibling = yt, gt = yt);
        return ft && wa(x, it), Q;
      }
      for (W = l(W); !yt.done; it++, yt = T.next())
        yt = C(W, x, it, yt.value, z), yt !== null && (t && (ee = yt.alternate, ee !== null && W.delete(
          ee.key === null ? it : ee.key
        )), h = n(yt, h, it), gt === null ? Q = yt : gt.sibling = yt, gt = yt);
      return t && W.forEach(function(Tg) {
        return e(x, Tg);
      }), ft && wa(x, it), Q;
    }
    function ot(x, h, T, z) {
      if (typeof T == "object" && T !== null && T.type === It && T.key === null && T.props.ref === void 0 && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Vt:
            t: {
              for (var Q = T.key; h !== null; ) {
                if (h.key === Q) {
                  if (Q = T.type, Q === It) {
                    if (h.tag === 7) {
                      a(
                        x,
                        h.sibling
                      ), z = i(
                        h,
                        T.props.children
                      ), Ia(z, T), z.return = x, x = z;
                      break t;
                    }
                  } else if (h.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === xt && wl(Q) === h.type) {
                    a(
                      x,
                      h.sibling
                    ), z = i(h, T.props), Ia(z, T), z.return = x, x = z;
                    break t;
                  }
                  a(x, h);
                  break;
                } else e(x, h);
                h = h.sibling;
              }
              T.type === It ? (z = Ol(
                T.props.children,
                x.mode,
                z,
                T.key
              ), Ia(z, T), z.return = x, x = z) : (z = pu(
                T.type,
                T.key,
                T.props,
                null,
                x.mode,
                z
              ), Ia(z, T), z.return = x, x = z);
            }
            return u(x);
          case Ut:
            t: {
              for (Q = T.key; h !== null; ) {
                if (h.key === Q)
                  if (h.tag === 4 && h.stateNode.containerInfo === T.containerInfo && h.stateNode.implementation === T.implementation) {
                    a(
                      x,
                      h.sibling
                    ), z = i(h, T.children || []), z.return = x, x = z;
                    break t;
                  } else {
                    a(x, h);
                    break;
                  }
                else e(x, h);
                h = h.sibling;
              }
              z = us(T, x.mode, z), z.return = x, x = z;
            }
            return u(x);
          case xt:
            return T = wl(T), ot(
              x,
              h,
              T,
              z
            );
        }
        if (St(T))
          return L(
            x,
            h,
            T,
            z
          );
        if (k(T)) {
          if (Q = k(T), typeof Q != "function") throw Error(r(150));
          return T = Q.call(T), X(
            x,
            h,
            T,
            z
          );
        }
        if (typeof T.then == "function")
          return ot(
            x,
            h,
            ju(T),
            z
          );
        if (T.$$typeof === $t)
          return ot(
            x,
            h,
            Eu(x, T),
            z
          );
        zu(x, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, h !== null && h.tag === 6 ? (a(x, h.sibling), z = i(h, T), z.return = x, x = z) : (a(x, h), z = ns(T, x.mode, z), z.return = x, x = z), u(x)) : a(x, h);
    }
    return function(x, h, T, z) {
      try {
        vn = 0;
        var Q = ot(
          x,
          h,
          T,
          z
        );
        return bi = null, Q;
      } catch (W) {
        if (W === hi || W === Ou) throw W;
        var gt = Ae(29, W, null, x.mode);
        return gt.lanes = z, gt.return = x, gt;
      } finally {
      }
    };
  }
  var Ul = Vf(!0), kf = Vf(!1), Wa = !1;
  function vs(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function gs(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Pa(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function tl(t, e, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Nt & 2) !== 0) {
      var i = l.pending;
      return i === null ? e.next = e : (e.next = i.next, i.next = e), l.pending = e, e = gu(t), Of(t, null, a), e;
    }
    return vu(t, l, e, a), gu(t);
  }
  function gn(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, zo(t, a);
    }
  }
  function ps(t, e) {
    var a = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var i = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var u = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? i = n = u : n = n.next = u, a = a.next;
        } while (a !== null);
        n === null ? i = n = e : n = n.next = e;
      } else i = n = e;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: n,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
  }
  var ys = !1;
  function pn() {
    if (ys) {
      var t = mi;
      if (t !== null) throw t;
    }
  }
  function yn(t, e, a, l) {
    ys = !1;
    var i = t.updateQueue;
    Wa = !1;
    var n = i.firstBaseUpdate, u = i.lastBaseUpdate, s = i.shared.pending;
    if (s !== null) {
      i.shared.pending = null;
      var m = s, S = m.next;
      m.next = null, u === null ? n = S : u.next = S, u = m;
      var A = t.alternate;
      A !== null && (A = A.updateQueue, s = A.lastBaseUpdate, s !== u && (s === null ? A.firstBaseUpdate = S : s.next = S, A.lastBaseUpdate = m));
    }
    if (n !== null) {
      var _ = i.baseState;
      u = 0, A = S = m = null, s = n;
      do {
        var y = s.lane & -536870913, C = y !== s.lane;
        if (C ? (vt & y) === y : (l & y) === y) {
          y !== 0 && y === Rl && (ys = !0), A !== null && (A = A.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var L = t, X = s;
            y = e;
            var ot = a;
            switch (X.tag) {
              case 1:
                if (L = X.payload, typeof L == "function") {
                  _ = L.call(ot, _, y);
                  break t;
                }
                _ = L;
                break t;
              case 3:
                L.flags = L.flags & -65537 | 128;
              case 0:
                if (L = X.payload, y = typeof L == "function" ? L.call(ot, _, y) : L, y == null) break t;
                _ = Z({}, _, y);
                break t;
              case 2:
                Wa = !0;
            }
          }
          y = s.callback, y !== null && (t.flags |= 64, C && (t.flags |= 8192), C = i.callbacks, C === null ? i.callbacks = [y] : C.push(y));
        } else
          C = {
            lane: y,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, A === null ? (S = A = C, m = _) : A = A.next = C, u |= y;
        if (s = s.next, s === null) {
          if (s = i.shared.pending, s === null)
            break;
          C = s, s = C.next, C.next = null, i.lastBaseUpdate = C, i.shared.pending = null;
        }
      } while (!0);
      A === null && (m = _), i.baseState = m, i.firstBaseUpdate = S, i.lastBaseUpdate = A, n === null && (i.shared.lanes = 0), cl |= u, t.lanes = u, t.memoizedState = _;
    }
  }
  function Qf(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Xf(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        Qf(a[t], e);
  }
  var el = Ze(null), _u = Ze(0);
  function Zf(t, e) {
    t = qa, Ot(_u, t), Ot(el, e), qa = t | e.baseLanes;
  }
  function xs() {
    Ot(_u, qa), Ot(el, el.current);
  }
  function Ss() {
    qa = _u.current, le(el), le(_u);
  }
  var me = Ze(null), pe = null;
  function al(t) {
    var e = t.alternate;
    Ot(he, he.current & 1), Ot(me, t), pe === null && (e === null || el.current !== null || e.memoizedState !== null) && (pe = t);
  }
  function Ts(t) {
    Ot(he, he.current), Ot(me, t), pe === null && (pe = t);
  }
  function Kf(t) {
    t.tag === 22 ? (Ot(he, he.current), Ot(me, t), pe === null && (pe = t)) : ll();
  }
  function ll() {
    Ot(he, he.current), Ot(me, me.current);
  }
  function Le(t) {
    le(me), pe === t && (pe = null), le(he);
  }
  var he = Ze(0);
  function xn(t, e) {
    Ot(me, me.current), Ot(he, e);
  }
  function Cs(t) {
    le(he), le(me), pe === t && (pe = null);
  }
  function Ru(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Xr(a) || Zr(a)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Ba = 0, rt = null, Dt = null, Pt = null, Mu = !1, vi = !1, Bl = !1, wu = 0, Sn = 0, gi = null, kv = 0;
  function Xt() {
    throw Error(r(321));
  }
  function Es(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!Ge(t[a], e[a])) return !1;
    return !0;
  }
  function Ns(t, e, a, l, i, n) {
    return Ba = n, rt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, K.H = t === null || t.memoizedState === null ? _d : Rd, Bl = !1, n = a(l, i), Bl = !1, vi && (n = $f(
      e,
      a,
      l,
      i
    )), Jf(t), n;
  }
  function Jf(t) {
    K.H = qu;
    var e = Dt !== null && Dt.next !== null;
    if (Ba = 0, Pt = Dt = rt = null, Mu = !1, Sn = 0, gi = null, e) throw Error(r(300));
    t === null || te || (t = t.dependencies, t !== null && Cu(t) && (te = !0));
  }
  function $f(t, e, a, l) {
    rt = t;
    var i = 0;
    do {
      if (vi && (gi = null), Sn = 0, vi = !1, 25 <= i) throw Error(r(301));
      if (i += 1, Pt = Dt = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      K.H = Iv, n = e(a, l);
    } while (vi);
    return n;
  }
  function Qv() {
    var t = K.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Tn(e) : e, t = t.useState()[0], (Dt !== null ? Dt.memoizedState : null) !== t && (rt.flags |= 1024), e;
  }
  function Os() {
    var t = wu !== 0;
    return wu = 0, t;
  }
  function As(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function js(t) {
    if (Mu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Mu = !1;
    }
    Ba = 0, Pt = Dt = rt = null, vi = !1, Sn = wu = 0, gi = null;
  }
  function Te() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Pt === null ? rt.memoizedState = Pt = t : Pt = Pt.next = t, Pt;
  }
  function Ft() {
    if (Dt === null) {
      var t = rt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Dt.next;
    var e = Pt === null ? rt.memoizedState : Pt.next;
    if (e !== null)
      Pt = e, Dt = t;
    else {
      if (t === null)
        throw rt.alternate === null ? Error(r(467)) : Error(r(310));
      Dt = t, t = {
        memoizedState: Dt.memoizedState,
        baseState: Dt.baseState,
        baseQueue: Dt.baseQueue,
        queue: Dt.queue,
        next: null
      }, Pt === null ? rt.memoizedState = Pt = t : Pt = Pt.next = t;
    }
    return Pt;
  }
  function Du() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Tn(t) {
    var e = Sn;
    return Sn += 1, gi === null && (gi = []), t = Lf(gi, t, e), e = rt, (Pt === null ? e.memoizedState : Pt.next) === null && (e = e.alternate, K.H = e === null || e.memoizedState === null ? _d : Rd), t;
  }
  function Uu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Tn(t);
      if (t.$$typeof === U) return;
      if (t.$$typeof === $t) return de(t);
    }
    throw Error(r(438, String(t)));
  }
  function zs(t) {
    var e = null, a = rt.updateQueue;
    if (a !== null && (e = a.memoCache), e == null) {
      var l = rt.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
        data: l.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = Du(), rt.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++)
        a[l] = G;
    return e.index++, a;
  }
  function Ha(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Bu(t) {
    var e = Ft();
    return _s(e, Dt, t);
  }
  function _s(t, e, a) {
    var l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var i = t.baseQueue, n = l.pending;
    if (n !== null) {
      if (i !== null) {
        var u = i.next;
        i.next = n.next, n.next = u;
      }
      e.baseQueue = i = n, l.pending = null;
    }
    if (n = t.baseState, i === null) t.memoizedState = n;
    else {
      e = i.next;
      var s = u = null, m = null, S = e, A = !1;
      do {
        var _ = S.lane & -536870913;
        if (_ !== S.lane ? (vt & _) === _ : (Ba & _) === _) {
          var y = S.revertLane;
          if (y === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }), _ === Rl && (A = !0);
          else if ((Ba & y) === y) {
            S = S.next, y === Rl && (A = !0);
            continue;
          } else
            _ = {
              lane: 0,
              revertLane: S.revertLane,
              gesture: null,
              action: S.action,
              hasEagerState: S.hasEagerState,
              eagerState: S.eagerState,
              next: null
            }, m === null ? (s = m = _, u = n) : m = m.next = _, rt.lanes |= y, cl |= y;
          _ = S.action, Bl && a(n, _), n = S.hasEagerState ? S.eagerState : a(n, _);
        } else
          y = {
            lane: _,
            revertLane: S.revertLane,
            gesture: S.gesture,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          }, m === null ? (s = m = y, u = n) : m = m.next = y, rt.lanes |= _, cl |= _;
        S = S.next;
      } while (S !== null && S !== e);
      if (m === null ? u = n : m.next = s, !Ge(n, t.memoizedState) && (te = !0, A && (a = mi, a !== null)))
        throw a;
      t.memoizedState = n, t.baseState = u, t.baseQueue = m, l.lastRenderedState = n;
    }
    return i === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function Rs(t) {
    var e = Ft(), a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch, i = a.pending, n = e.memoizedState;
    if (i !== null) {
      a.pending = null;
      var u = i = i.next;
      do
        n = t(n, u.action), u = u.next;
      while (u !== i);
      Ge(n, e.memoizedState) || (te = !0), e.memoizedState = n, e.baseQueue === null && (e.baseState = n), a.lastRenderedState = n;
    }
    return [n, l];
  }
  function Ff(t, e, a) {
    var l = rt, i = Ft(), n = ft;
    if (n) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = e();
    var u = !Ge(
      (Dt || i).memoizedState,
      a
    );
    if (u && (i.memoizedState = a, te = !0), i = i.queue, Ds(Pf.bind(null, l, i, t), [
      t
    ]), t = i.getSnapshot !== e || u || Pt !== null && (Pt.memoizedState.tag & 1) !== 0, pi(
      t ? 9 : 8,
      { destroy: void 0 },
      Wf.bind(null, l, i, a, e),
      null
    ), t) {
      if (l.flags |= 2048, Bt === null) throw Error(r(349));
      n || (Ba & 127) !== 0 || If(l, e, a);
    }
    return a;
  }
  function If(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = rt.updateQueue, e === null ? (e = Du(), rt.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function Wf(t, e, a, l) {
    e.value = a, e.getSnapshot = l, td(e) && ed(t);
  }
  function Pf(t, e, a) {
    return a(function() {
      td(e) && ed(t);
    });
  }
  function td(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !Ge(t, a);
    } catch {
      return !0;
    }
  }
  function ed(t) {
    var e = Nl(t, 2);
    e !== null && Re(e, t, 2);
  }
  function Ms(t) {
    var e = Te();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), Bl) {
        Qa(!0);
        try {
          a();
        } finally {
          Qa(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ha,
      lastRenderedState: t
    }, e;
  }
  function ad(t, e, a, l) {
    return t.baseState = a, _s(
      t,
      Dt,
      typeof l == "function" ? l : Ha
    );
  }
  function Xv(t, e, a, l, i) {
    if (Lu(t)) throw Error(r(485));
    if (t = e.action, t !== null) {
      var n = {
        payload: i,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(u) {
          n.listeners.push(u);
        }
      };
      K.T !== null ? a(!0) : n.isTransition = !1, l(n), a = e.pending, a === null ? (n.next = e.pending = n, ld(e, n)) : (n.next = a.next, e.pending = a.next = n);
    }
  }
  function ld(t, e) {
    var a = e.action, l = e.payload, i = t.state;
    if (e.isTransition) {
      var n = K.T, u = {};
      u.types = n !== null ? n.types : null, K.T = u;
      try {
        var s = a(i, l), m = K.S;
        m !== null && m(u, s), id(t, e, s);
      } catch (S) {
        ws(t, e, S);
      } finally {
        n !== null && u.types !== null && (n.types = u.types), K.T = n;
      }
    } else
      try {
        n = a(i, l), id(t, e, n);
      } catch (S) {
        ws(t, e, S);
      }
  }
  function id(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        nd(t, e, l);
      },
      function(l) {
        return ws(t, e, l);
      }
    ) : nd(t, e, a);
  }
  function nd(t, e, a) {
    e.status = "fulfilled", e.value = a, ud(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, ld(t, a)));
  }
  function ws(t, e, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = a, ud(e), e = e.next;
      while (e !== l);
    }
    t.action = null;
  }
  function ud(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function cd(t, e) {
    return e;
  }
  function sd(t, e) {
    if (ft) {
      var a = Bt.formState;
      if (a !== null) {
        t: {
          var l = rt;
          if (ft) {
            if (Ht) {
              e: {
                for (var i = Ht, n = Pe; i.nodeType !== 8; ) {
                  if (!n) {
                    i = null;
                    break e;
                  }
                  if (i = ea(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break e;
                  }
                }
                n = i.data, i = n === "F!" || n === "F" ? i : null;
              }
              if (i) {
                Ht = ea(
                  i.nextSibling
                ), l = i.data === "F!";
                break t;
              }
            }
            $a(l);
          }
          l = !1;
        }
        l && (e = a[0]);
      }
    }
    return a = Te(), a.memoizedState = a.baseState = e, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: cd,
      lastRenderedState: e
    }, a.queue = l, a = Ad.bind(
      null,
      rt,
      l
    ), l.dispatch = a, l = Ms(!1), n = Ls.bind(
      null,
      rt,
      !1,
      l.queue
    ), l = Te(), i = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = i, a = Xv.bind(
      null,
      rt,
      i,
      n,
      a
    ), i.dispatch = a, l.memoizedState = t, [e, a, !1];
  }
  function rd(t) {
    var e = Ft();
    return od(e, Dt, t);
  }
  function od(t, e, a) {
    if (e = _s(
      t,
      e,
      cd
    )[0], t = Bu(Ha)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = Tn(e);
      } catch (u) {
        throw u === hi ? Ou : u;
      }
    else l = e;
    e = Ft();
    var i = e.queue, n = i.dispatch;
    return a !== e.memoizedState && (rt.flags |= 2048, pi(
      9,
      { destroy: void 0 },
      Zv.bind(null, i, a),
      null
    )), [l, n, t];
  }
  function Zv(t, e) {
    t.action = e;
  }
  function fd(t) {
    var e = Ft(), a = Dt;
    if (a !== null)
      return od(e, a, t);
    Ft(), e = e.memoizedState, a = Ft();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [e, l, !1];
  }
  function pi(t, e, a, l) {
    return t = { tag: t, create: a, deps: l, inst: e, next: null }, e = rt.updateQueue, e === null && (e = Du(), rt.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t;
  }
  function dd() {
    return Ft().memoizedState;
  }
  function Hu(t, e, a, l) {
    var i = Te();
    rt.flags |= t, i.memoizedState = pi(
      1 | e,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Gu(t, e, a, l) {
    var i = Ft();
    l = l === void 0 ? null : l;
    var n = i.memoizedState.inst;
    Dt !== null && l !== null && Es(l, Dt.memoizedState.deps) ? i.memoizedState = pi(e, n, a, l) : (rt.flags |= t, i.memoizedState = pi(
      1 | e,
      n,
      a,
      l
    ));
  }
  function md(t, e) {
    Hu(8390656, 8, t, e);
  }
  function Ds(t, e) {
    Gu(2048, 8, t, e);
  }
  function Kv(t) {
    rt.flags |= 4;
    var e = rt.updateQueue;
    if (e === null)
      e = Du(), rt.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function hd(t) {
    var e = Ft().memoizedState;
    return Kv({ ref: e, nextImpl: t }), function() {
      if ((Nt & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function bd(t, e) {
    return Gu(4, 2, t, e);
  }
  function vd(t, e) {
    return Gu(4, 4, t, e);
  }
  function gd(t, e) {
    if (typeof e == "function") {
      t = t();
      var a = e(t);
      return function() {
        typeof a == "function" ? a() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function pd(t, e, a) {
    a = a != null ? a.concat([t]) : null, Gu(4, 4, gd.bind(null, e, t), a);
  }
  function Us() {
  }
  function yd(t, e) {
    var a = Ft();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && Es(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t);
  }
  function xd(t, e) {
    var a = Ft();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && Es(e, l[1]))
      return l[0];
    if (l = t(), Bl) {
      Qa(!0);
      try {
        t();
      } finally {
        Qa(!1);
      }
    }
    return a.memoizedState = [l, e], l;
  }
  function Bs(t, e, a) {
    return a === void 0 || (Ba & 1073741824) !== 0 && (vt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = _m(), rt.lanes |= t, cl |= t, a);
  }
  function Sd(t, e, a, l) {
    return Ge(a, e) ? a : el.current !== null ? (t = Bs(t, a, l), Ge(t, e) || (te = !0), t) : (Ba & 106) === 0 || (Ba & 1073741824) !== 0 && (vt & 261930) === 0 ? (te = !0, t.memoizedState = a) : (t = _m(), rt.lanes |= t, cl |= t, e);
  }
  function Td(t, e, a, l, i) {
    var n = at.p;
    at.p = n !== 0 && 8 > n ? n : 8;
    var u = K.T, s = {};
    s.types = u !== null ? u.types : null, K.T = s, Ls(t, !1, e, a);
    try {
      var m = i(), S = K.S;
      if (S !== null && S(s, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var A = Vv(
          m,
          l
        );
        Cn(
          t,
          e,
          A,
          ke(t)
        );
      } else
        Cn(
          t,
          e,
          l,
          ke(t)
        );
    } catch (_) {
      Cn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: _ },
        ke()
      );
    } finally {
      at.p = n, u !== null && s.types !== null && (u.types = s.types), K.T = u;
    }
  }
  function Jv() {
  }
  function Hs(t, e, a, l) {
    if (t.tag !== 5) throw Error(r(476));
    var i = Cd(t).queue;
    Td(
      t,
      i,
      e,
      Xe,
      a === null ? Jv : function() {
        return Ed(t), a(l);
      }
    );
  }
  function Cd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Xe,
      baseState: Xe,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ha,
        lastRenderedState: Xe
      },
      next: null
    };
    var a = {};
    return e.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ha,
        lastRenderedState: a
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Ed(t) {
    var e = Cd(t);
    e.next === null && (e = t.alternate.memoizedState), Cn(
      t,
      e.next.queue,
      {},
      ke()
    );
  }
  function Gs() {
    return de(Hi);
  }
  function Nd() {
    return Ft().memoizedState;
  }
  function Od() {
    return Ft().memoizedState;
  }
  function $v(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = ke();
          t = Pa(a);
          var l = tl(e, t, a);
          l !== null && (Re(l, e, a), gn(l, e, a)), e = { cache: ds() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Fv(t, e, a) {
    var l = ke();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Lu(t) ? jd(e, a) : (a = ls(t, e, a, l), a !== null && (Re(a, t, l), zd(a, e, l)));
  }
  function Ad(t, e, a) {
    var l = ke();
    Cn(t, e, a, l);
  }
  function Cn(t, e, a, l) {
    var i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Lu(t)) jd(e, i);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = e.lastRenderedReducer, n !== null))
        try {
          var u = e.lastRenderedState, s = n(u, a);
          if (i.hasEagerState = !0, i.eagerState = s, Ge(s, u))
            return vu(t, e, i, 0), Bt === null && bu(), !1;
        } catch {
        } finally {
        }
      if (a = ls(t, e, i, l), a !== null)
        return Re(a, t, l), zd(a, e, l), !0;
    }
    return !1;
  }
  function Ls(t, e, a, l) {
    if (l = {
      lane: 2,
      revertLane: zr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Lu(t)) {
      if (e) throw Error(r(479));
    } else
      e = ls(
        t,
        a,
        l,
        2
      ), e !== null && Re(e, t, 2);
  }
  function Lu(t) {
    var e = t.alternate;
    return t === rt || e !== null && e === rt;
  }
  function jd(t, e) {
    vi = Mu = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function zd(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, zo(t, a);
    }
  }
  var qu = {
    readContext: de,
    use: Uu,
    useCallback: Xt,
    useContext: Xt,
    useEffect: Xt,
    useImperativeHandle: Xt,
    useLayoutEffect: Xt,
    useInsertionEffect: Xt,
    useMemo: Xt,
    useReducer: Xt,
    useRef: Xt,
    useState: Xt,
    useDebugValue: Xt,
    useDeferredValue: Xt,
    useTransition: Xt,
    useSyncExternalStore: Xt,
    useId: Xt,
    useHostTransitionStatus: Xt,
    useFormState: Xt,
    useActionState: Xt,
    useOptimistic: Xt,
    useMemoCache: Xt,
    useCacheRefresh: Xt,
    useEffectEvent: Xt
  }, _d = {
    readContext: de,
    use: Uu,
    useCallback: function(t, e) {
      return Te().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: de,
    useEffect: md,
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, Hu(
        4194308,
        4,
        gd.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return Hu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Hu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var a = Te();
      e = e === void 0 ? null : e;
      var l = t();
      if (Bl) {
        Qa(!0);
        try {
          t();
        } finally {
          Qa(!1);
        }
      }
      return a.memoizedState = [l, e], l;
    },
    useReducer: function(t, e, a) {
      var l = Te();
      if (a !== void 0) {
        var i = a(e);
        if (Bl) {
          Qa(!0);
          try {
            a(e);
          } finally {
            Qa(!1);
          }
        }
      } else i = e;
      return l.memoizedState = l.baseState = i, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: i
      }, l.queue = t, t = t.dispatch = Fv.bind(
        null,
        rt,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var e = Te();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Ms(t);
      var e = t.queue, a = Ad.bind(null, rt, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: Us,
    useDeferredValue: function(t, e) {
      var a = Te();
      return Bs(a, t, e);
    },
    useTransition: function() {
      var t = Ms(!1);
      return t = Td.bind(
        null,
        rt,
        t.queue,
        !0,
        !1
      ), Te().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, a) {
      var l = rt, i = Te();
      if (ft) {
        if (a === void 0)
          throw Error(r(407));
        a = a();
      } else {
        if (a = e(), Bt === null)
          throw Error(r(349));
        (vt & 127) !== 0 || If(l, e, a);
      }
      i.memoizedState = a;
      var n = { value: a, getSnapshot: e };
      return i.queue = n, md(Pf.bind(null, l, n, t), [
        t
      ]), l.flags |= 2048, pi(
        9,
        { destroy: void 0 },
        Wf.bind(
          null,
          l,
          n,
          a,
          e
        ),
        null
      ), a;
    },
    useId: function() {
      var t = Te(), e = Bt.identifierPrefix;
      if (ft) {
        var a = va, l = ba;
        a = (l & ~(1 << 32 - Be(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = wu++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = kv++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Gs,
    useFormState: sd,
    useActionState: sd,
    useOptimistic: function(t) {
      var e = Te();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = Ls.bind(
        null,
        rt,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: zs,
    useCacheRefresh: function() {
      return Te().memoizedState = $v.bind(
        null,
        rt
      );
    },
    useEffectEvent: function(t) {
      var e = Te(), a = { impl: t };
      return e.memoizedState = a, function() {
        if ((Nt & 2) !== 0)
          throw Error(r(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, Rd = {
    readContext: de,
    use: Uu,
    useCallback: yd,
    useContext: de,
    useEffect: Ds,
    useImperativeHandle: pd,
    useInsertionEffect: bd,
    useLayoutEffect: vd,
    useMemo: xd,
    useReducer: Bu,
    useRef: dd,
    useState: function() {
      return Bu(Ha);
    },
    useDebugValue: Us,
    useDeferredValue: function(t, e) {
      var a = Ft();
      return Sd(
        a,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Bu(Ha)[0], e = Ft().memoizedState;
      return [
        typeof t == "boolean" ? t : Tn(t),
        e
      ];
    },
    useSyncExternalStore: Ff,
    useId: Nd,
    useHostTransitionStatus: Gs,
    useFormState: rd,
    useActionState: rd,
    useOptimistic: function(t, e) {
      var a = Ft();
      return ad(a, Dt, t, e);
    },
    useMemoCache: zs,
    useCacheRefresh: Od,
    useEffectEvent: hd
  }, Iv = {
    readContext: de,
    use: Uu,
    useCallback: yd,
    useContext: de,
    useEffect: Ds,
    useImperativeHandle: pd,
    useInsertionEffect: bd,
    useLayoutEffect: vd,
    useMemo: xd,
    useReducer: Rs,
    useRef: dd,
    useState: function() {
      return Rs(Ha);
    },
    useDebugValue: Us,
    useDeferredValue: function(t, e) {
      var a = Ft();
      return Dt === null ? Bs(a, t, e) : Sd(
        a,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Rs(Ha)[0], e = Ft().memoizedState;
      return [
        typeof t == "boolean" ? t : Tn(t),
        e
      ];
    },
    useSyncExternalStore: Ff,
    useId: Nd,
    useHostTransitionStatus: Gs,
    useFormState: fd,
    useActionState: fd,
    useOptimistic: function(t, e) {
      var a = Ft();
      return Dt !== null ? ad(a, Dt, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: zs,
    useCacheRefresh: Od,
    useEffectEvent: hd
  };
  function qs(t, e, a, l) {
    e = t.memoizedState, a = a(l, e), a = a == null ? e : Z({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var Ys = {
    enqueueSetState: function(t, e, a) {
      t = t._reactInternals;
      var l = ke(), i = Pa(l);
      i.payload = e, a != null && (i.callback = a), e = tl(t, i, l), e !== null && (Re(e, t, l), gn(e, t, l));
    },
    enqueueReplaceState: function(t, e, a) {
      t = t._reactInternals;
      var l = ke(), i = Pa(l);
      i.tag = 1, i.payload = e, a != null && (i.callback = a), e = tl(t, i, l), e !== null && (Re(e, t, l), gn(e, t, l));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var a = ke(), l = Pa(a);
      l.tag = 2, e != null && (l.callback = e), e = tl(t, l, a), e !== null && (Re(e, t, a), gn(e, t, a));
    }
  };
  function Md(t, e, a, l, i, n, u) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, n, u) : e.prototype && e.prototype.isPureReactComponent ? !rn(a, l) || !rn(i, n) : !0;
  }
  function wd(t, e, a, l) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, l), e.state !== t && Ys.enqueueReplaceState(e, e.state, null);
  }
  function Hl(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var l in e)
        l !== "ref" && (a[l] = e[l]);
    }
    if (t = t.defaultProps) {
      a === e && (a = Z({}, a));
      for (var i in t)
        a[i] === void 0 && (a[i] = t[i]);
    }
    return a;
  }
  function Dd(t) {
    hu(t);
  }
  function Ud(t) {
    console.error(t);
  }
  function Bd(t) {
    hu(t);
  }
  function Yu(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Hd(t, e, a) {
    try {
      var l = t.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Vs(t, e, a) {
    return a = Pa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Yu(t, e);
    }, a;
  }
  function Gd(t) {
    return t = Pa(t), t.tag = 3, t;
  }
  function Ld(t, e, a, l) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var n = l.value;
      t.payload = function() {
        return i(n);
      }, t.callback = function() {
        Hd(e, a, l);
      };
    }
    var u = a.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (t.callback = function() {
      Hd(e, a, l), typeof i != "function" && (sl === null ? sl = /* @__PURE__ */ new Set([this]) : sl.add(this));
      var s = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function Wv(t, e, a, l, i) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (e = a.alternate, e !== null && zl(
        e,
        a,
        i,
        !0
      ), a = me.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return pe === null ? sc() : a.alternate === null && Zt === 0 && (Zt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, l === Au ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), Or(t, l, i)), !1;
          case 22:
            return a.flags |= 65536, l === Au ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Or(t, l, i)), !1;
        }
        throw Error(r(435, a.tag));
      }
      return Or(t, l, i), sc(), !1;
    }
    if (ft)
      return e = me.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, l !== ss && (t = Error(r(422), { cause: l }), dn(Fe(t, a)))) : (l !== ss && (e = Error(r(423), {
        cause: l
      }), dn(
        Fe(e, a)
      )), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, l = Fe(l, a), i = Vs(
        t.stateNode,
        l,
        i
      ), ps(t, i), Zt !== 4 && (Zt = 2)), !1;
    var n = Error(r(520), { cause: l });
    if (n = Fe(n, a), Rn === null ? Rn = [n] : Rn.push(n), Zt !== 4 && (Zt = 2), e === null) return !0;
    l = Fe(l, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = i & -i, a.lanes |= t, t = Vs(a.stateNode, l, t), ps(a, t), !1;
        case 1:
          if (e = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (sl === null || !sl.has(n))))
            return a.flags |= 65536, i &= -i, a.lanes |= i, i = Gd(i), Ld(
              i,
              t,
              a,
              l
            ), ps(a, i), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var ks = Error(r(461)), te = !1;
  function ie(t, e, a, l) {
    e.child = t === null ? kf(e, null, a, l) : Ul(
      e,
      t.child,
      a,
      l
    );
  }
  function qd(t, e, a, l, i) {
    a = a.render;
    var n = e.ref;
    if ("ref" in l) {
      var u = {};
      for (var s in l)
        s !== "ref" && (u[s] = l[s]);
    } else u = l;
    return _l(e), l = Ns(
      t,
      e,
      a,
      u,
      n,
      i
    ), s = Os(), t !== null && !te ? (As(t, e, i), Ga(t, e, i)) : (ft && s && xu(e), e.flags |= 1, ie(t, e, l, i), e.child);
  }
  function Yd(t, e, a, l, i) {
    if (t === null) {
      var n = a.type;
      return typeof n == "function" && !is(n) && n.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = n, Vd(
        t,
        e,
        n,
        l,
        i
      )) : (t = pu(
        a.type,
        null,
        l,
        e,
        e.mode,
        i
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (n = t.child, !Is(t, i)) {
      var u = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : rn, a(u, l) && t.ref === e.ref)
        return Ga(t, e, i);
    }
    return e.flags |= 1, t = Ma(n, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Vd(t, e, a, l, i) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (rn(n, l) && t.ref === e.ref)
        if (te = !1, e.pendingProps = l = n, Is(t, i))
          (t.flags & 131072) !== 0 && (te = !0);
        else
          return e.lanes = t.lanes, Ga(t, e, i);
    }
    return Qs(
      t,
      e,
      a,
      l,
      i
    );
  }
  function kd(t, e, a, l) {
    var i = l.children, n = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | a : a, t !== null) {
          for (l = e.child = t.child, i = 0; l !== null; )
            i = i | l.lanes | l.childLanes, l = l.sibling;
          l = i & ~n;
        } else l = 0, e.child = null;
        return Qd(
          t,
          e,
          n,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Nu(
          e,
          n !== null ? n.cachePool : null
        ), n !== null ? Zf(e, n) : xs(), Kf(e);
      else
        return l = e.lanes = 536870912, Qd(
          t,
          e,
          n !== null ? n.baseLanes | a : a,
          a,
          l
        );
    } else
      n !== null ? (Nu(e, n.cachePool), Zf(e, n), ll(), e.memoizedState = null) : (t !== null && Nu(e, null), xs(), ll());
    return ie(t, e, i, a), e.child;
  }
  function En(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Qd(t, e, a, l, i) {
    var n = hs();
    return n = n === null ? null : { parent: Wt._currentValue, pool: n }, e.memoizedState = {
      baseLanes: a,
      cachePool: n
    }, t !== null && Nu(e, null), xs(), Kf(e), t !== null && zl(t, e, l, !0), e.childLanes = i, null;
  }
  function Vu(t, e) {
    return e = ku(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Xd(t, e, a) {
    return Ul(e, t.child, null, a), t = Vu(e, e.pendingProps), t.flags |= 2, Le(e), e.memoizedState = null, t;
  }
  function Pv(t, e, a) {
    var l = e.pendingProps, i = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ft) {
        if (l.mode === "hidden")
          return t = Vu(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, En(null, t);
        if (Ts(e), (t = Ht) ? (t = gh(
          t,
          Pe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ka !== null ? { id: ba, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = jf(t), a.return = e, e.child = a, se = e, Ht = null)) : t = null, t === null) throw $a(e);
        return e.lanes = 536870912, null;
      }
      return Vu(e, l);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var u = n.dehydrated;
      if (Ts(e), i)
        if (e.flags & 256)
          e.flags &= -257, e = Xd(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (te || zl(t, e, a, !1), i = (a & t.childLanes) !== 0, te || i) {
        if (el.current === null) {
          if (l = Bt, l !== null && (u = _o(l, a), u !== 0 && u !== n.retryLane))
            throw n.retryLane = u, Nl(t, u), Re(l, t, u), ks;
          sc();
        }
        e = Xd(
          t,
          e,
          a
        );
      } else
        t = n.treeContext, Ht = ea(u.nextSibling), se = e, ft = !0, Ja = null, Pe = !1, t !== null && Rf(e, t), e = Vu(e, l), e.flags |= 134221824;
      return e;
    }
    return t = Ma(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function yi(t, e) {
    var a = e.ref;
    if (a === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(r(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function Qs(t, e, a, l, i) {
    return _l(e), a = Ns(
      t,
      e,
      a,
      l,
      void 0,
      i
    ), l = Os(), t !== null && !te ? (As(t, e, i), Ga(t, e, i)) : (ft && l && xu(e), e.flags |= 1, ie(t, e, a, i), e.child);
  }
  function Zd(t, e, a, l, i, n) {
    return _l(e), e.updateQueue = null, a = $f(
      e,
      l,
      a,
      i
    ), Jf(t), l = Os(), t !== null && !te ? (As(t, e, n), Ga(t, e, n)) : (ft && l && xu(e), e.flags |= 1, ie(t, e, a, n), e.child);
  }
  function Kd(t, e, a, l, i) {
    if (_l(e), e.stateNode === null) {
      var n = ri, u = a.contextType;
      typeof u == "object" && u !== null && (n = de(u)), n = new a(l, n), e.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Ys, e.stateNode = n, n._reactInternals = e, n = e.stateNode, n.props = l, n.state = e.memoizedState, n.refs = {}, vs(e), u = a.contextType, n.context = typeof u == "object" && u !== null ? de(u) : ri, n.state = e.memoizedState, u = a.getDerivedStateFromProps, typeof u == "function" && (qs(
        e,
        a,
        u,
        l
      ), n.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (u = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), u !== n.state && Ys.enqueueReplaceState(n, n.state, null), yn(e, l, n, i), pn(), n.state = e.memoizedState), typeof n.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      n = e.stateNode;
      var s = e.memoizedProps, m = Hl(a, s);
      n.props = m;
      var S = n.context, A = a.contextType;
      u = ri, typeof A == "object" && A !== null && (u = de(A));
      var _ = a.getDerivedStateFromProps;
      A = typeof _ == "function" || typeof n.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, A || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (s || S !== u) && wd(
        e,
        n,
        l,
        u
      ), Wa = !1;
      var y = e.memoizedState;
      n.state = y, yn(e, l, n, i), pn(), S = e.memoizedState, s || y !== S || Wa ? (typeof _ == "function" && (qs(
        e,
        a,
        _,
        l
      ), S = e.memoizedState), (m = Wa || Md(
        e,
        a,
        m,
        l,
        y,
        S,
        u
      )) ? (A || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = S), n.props = l, n.state = S, n.context = u, l = m) : (typeof n.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      n = e.stateNode, gs(t, e), u = e.memoizedProps, A = Hl(a, u), n.props = A, _ = e.pendingProps, y = n.context, S = a.contextType, m = ri, typeof S == "object" && S !== null && (m = de(S)), s = a.getDerivedStateFromProps, (S = typeof s == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (u !== _ || y !== m) && wd(
        e,
        n,
        l,
        m
      ), Wa = !1, y = e.memoizedState, n.state = y, yn(e, l, n, i), pn();
      var C = e.memoizedState;
      u !== _ || y !== C || Wa || t !== null && t.dependencies !== null && Cu(t.dependencies) ? (typeof s == "function" && (qs(
        e,
        a,
        s,
        l
      ), C = e.memoizedState), (A = Wa || Md(
        e,
        a,
        A,
        l,
        y,
        C,
        m
      ) || t !== null && t.dependencies !== null && Cu(t.dependencies)) ? (S || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(l, C, m), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        l,
        C,
        m
      )), typeof n.componentDidUpdate == "function" && (e.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = C), n.props = l, n.state = C, n.context = m, l = A) : (typeof n.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return n = l, yi(t, e), l = (e.flags & 128) !== 0, n || l ? (n = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : n.render(), e.flags |= 1, t !== null && l ? (e.child = Ul(
      e,
      t.child,
      null,
      i
    ), e.child = Ul(
      e,
      null,
      a,
      i
    )) : ie(t, e, a, i), e.memoizedState = n.state, t = e.child) : t = Ga(
      t,
      e,
      i
    ), t;
  }
  function Jd(t, e, a, l) {
    return Al(), e.flags |= 256, ie(t, e, a, l), e.child;
  }
  var Xs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Zs(t) {
    return { baseLanes: t, cachePool: Hf() };
  }
  function Ks(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Ve), t;
  }
  function $d(t, e, a) {
    var l = e.pendingProps, i = !1, n = (e.flags & 128) !== 0, u;
    if ((u = n) || (u = t !== null && t.memoizedState === null ? !1 : (he.current & 2) !== 0), u && (i = !0, e.flags &= -129), u = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ft) {
        if (i ? al(e) : ll(), (t = Ht) ? (t = gh(
          t,
          Pe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ka !== null ? { id: ba, overflow: va } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = jf(t), a.return = e, e.child = a, se = e, Ht = null)) : t = null, t === null) throw $a(e);
        return Zr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return n = l.children, l = l.fallback, i ? (ll(), i = e.mode, n = ku(
        { mode: "hidden", children: n },
        i
      ), l = Ol(
        l,
        i,
        a,
        null
      ), n.return = e, l.return = e, n.sibling = l, e.child = n, l = e.child, l.memoizedState = Zs(a), l.childLanes = Ks(
        t,
        u,
        a
      ), e.memoizedState = Xs, En(null, l)) : (al(e), Js(e, n));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (m !== null)
        return t0(
          t,
          e,
          n,
          u,
          l,
          m,
          s,
          a
        );
    }
    return i ? (ll(), i = l.fallback, n = e.mode, s = t.child, m = s.sibling, l = Ma(s, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = s.subtreeFlags & 1206910976, m !== null ? i = Ma(m, i) : (i = Ol(
      i,
      n,
      a,
      null
    ), i.flags |= 2), i.return = e, l.return = e, l.sibling = i, e.child = l, En(null, l), l = e.child, i = t.child.memoizedState, i === null ? i = Zs(a) : (n = i.cachePool, n !== null ? (s = Wt._currentValue, n = n.parent !== s ? { parent: s, pool: s } : n) : n = Hf(), i = {
      baseLanes: i.baseLanes | a,
      cachePool: n
    }), l.memoizedState = i, l.childLanes = Ks(
      t,
      u,
      a
    ), e.memoizedState = Xs, En(t.child, l)) : (al(e), a = t.child, t = a.sibling, a = Ma(a, {
      mode: "visible",
      children: l.children
    }), a.return = e, a.sibling = null, t !== null && (u = e.deletions, u === null ? (e.deletions = [t], e.flags |= 16) : u.push(t)), e.child = a, e.memoizedState = null, a);
  }
  function Js(t, e) {
    return e = ku(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ku(t, e) {
    return t = Ae(22, t, null, e), t.lanes = 0, t;
  }
  function Qu(t, e, a) {
    return Ul(e, t.child, null, a), t = Js(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function t0(t, e, a, l, i, n, u, s) {
    if (a)
      return e.flags & 256 ? (al(e), e.flags &= -257, Qu(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (ll(), e.child = t.child, e.flags |= 128, null) : (ll(), n = i.fallback, u = e.mode, i = ku(
        { mode: "visible", children: i.children },
        u
      ), n = Ol(
        n,
        u,
        s,
        null
      ), n.flags |= 2, i.return = e, n.return = e, i.sibling = n, e.child = i, Ul(e, t.child, null, s), i = e.child, i.memoizedState = Zs(s), i.childLanes = Ks(
        t,
        l,
        s
      ), e.memoizedState = Xs, En(null, i));
    if (al(e), Zr(n)) {
      if (l = n.nextSibling && n.nextSibling.dataset, l) var m = l.dgst;
      return l = m, l !== "" && (i = Error(r(419)), i.stack = "", i.digest = l, dn({ value: i, source: null, stack: null })), Qu(
        t,
        e,
        s
      );
    }
    if (te || zl(t, e, s, !1), l = (s & t.childLanes) !== 0, te || l) {
      if (el.current !== null)
        return Qu(
          t,
          e,
          s
        );
      if (l = Bt, l !== null && (i = _o(
        l,
        s
      ), i !== 0 && i !== u.retryLane))
        throw u.retryLane = i, Nl(t, i), Re(l, t, i), ks;
      return Xr(n) || sc(), Qu(
        t,
        e,
        s
      );
    }
    return Xr(n) ? (e.flags |= 192, e.child = t.child, null) : (t = u.treeContext, Ht = ea(n.nextSibling), se = e, ft = !0, Ja = null, Pe = !1, t !== null && Rf(e, t), e = Js(
      e,
      i.children
    ), e.flags |= 134221824, e);
  }
  function Fd(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), Tu(t.return, e, a);
  }
  function Id(t) {
    for (var e = null; t !== null; ) {
      var a = t.alternate;
      a !== null && Ru(a) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Xu(t, e, a, l, i, n) {
    var u = t.memoizedState;
    u === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: i,
      treeForkCount: n
    } : (u.isBackwards = e, u.rendering = null, u.renderingStartTime = 0, u.last = l, u.tail = a, u.tailMode = i, u.treeForkCount = n);
  }
  function $s(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var a = e.sibling;
      e.sibling = t.child, t.child = e, e = a;
    }
  }
  function Fs(t, e, a) {
    var l = e.pendingProps, i = l.revealOrder, n = l.tail;
    l = l.children;
    var u = he.current;
    if (e.flags & 128)
      return xn(e, u), null;
    var s = (u & 2) !== 0;
    if (s ? (u = u & 1 | 2, e.flags |= 128) : u &= 1, xn(e, u), i === "backwards" && t !== null ? ($s(t), ie(t, e, l, a), $s(t)) : ie(t, e, l, a), l = ft ? fn : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Fd(t, a, e);
        else if (t.tag === 19)
          Fd(t, a, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (i) {
      case "backwards":
        a = Id(e.child), a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null, $s(e)), Xu(
          e,
          !0,
          i,
          null,
          n,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, i = e.child, e.child = null; i !== null; ) {
          if (t = i.alternate, t !== null && Ru(t) === null) {
            e.child = i;
            break;
          }
          t = i.sibling, i.sibling = a, a = i, i = t;
        }
        Xu(
          e,
          !0,
          a,
          null,
          n,
          l
        );
        break;
      case "together":
        Xu(
          e,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        a = Id(e.child), a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null), Xu(
          e,
          !1,
          i,
          a,
          n,
          l
        );
    }
    return e.child;
  }
  function Wd(t, e, a) {
    var l = e.pendingProps;
    return Fa(e, e.type, l.value), ie(t, e, l.children, a), e.child;
  }
  function Ga(t, e, a) {
    if (t !== null && (e.dependencies = t.dependencies), cl |= e.lanes, (a & e.childLanes) === 0)
      if (t !== null) {
        if (zl(
          t,
          e,
          a,
          !1
        ), (a & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, a = Ma(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        t = t.sibling, a = a.sibling = Ma(t, t.pendingProps), a.return = e;
      a.sibling = null;
    }
    return e.child;
  }
  function Is(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Cu(t)));
  }
  function e0(t, e, a) {
    switch (e.tag) {
      case 3:
        Kl(e, e.stateNode.containerInfo), Fa(e, Wt, t.memoizedState.cache), Al();
        break;
      case 27:
      case 5:
        ki(e);
        break;
      case 4:
        Kl(e, e.stateNode.containerInfo);
        break;
      case 10:
        Fa(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Ts(e), null;
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return al(e), e.flags |= 128, null;
          l = zl(
            t,
            e,
            a,
            !1
          );
          var i = e.child.childLanes;
          return l || (a & i) !== 0 ? $d(t, e, a) : (al(e), t = Ga(
            t,
            e,
            a
          ), t !== null ? t.sibling : null);
        }
        al(e);
        break;
      case 19:
        if (e.flags & 128)
          return Fs(
            t,
            e,
            a
          );
        if (i = (t.flags & 128) !== 0, l = (a & e.childLanes) !== 0, l || (zl(
          t,
          e,
          a,
          !1
        ), l = (a & e.childLanes) !== 0), i) {
          if (l)
            return Fs(
              t,
              e,
              a
            );
          e.flags |= 128;
        }
        if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), xn(e, he.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, kd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        Fa(e, Wt, t.memoizedState.cache);
    }
    return Ga(t, e, a);
  }
  function Pd(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        te = !0;
      else {
        if (!Is(t, a) && (e.flags & 128) === 0)
          return te = !1, e0(
            t,
            e,
            a
          );
        te = (t.flags & 131072) !== 0;
      }
    else
      te = !1, ft && (e.flags & 1048576) !== 0 && _f(e, fn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = wl(e.elementType), e.type = t, typeof t == "function")
            is(t) ? (l = Hl(t, l), e.tag = 1, e = Kd(
              null,
              e,
              t,
              l,
              a
            )) : (e.tag = 0, e = Qs(
              null,
              e,
              t,
              l,
              a
            ));
          else {
            if (t != null) {
              var i = t.$$typeof;
              if (i === Y) {
                e.tag = 11, e = qd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (i === zt) {
                e.tag = 14, e = Yd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (i === $t) {
                e.tag = 10, e.type = t, e = Wd(
                  null,
                  e,
                  a
                );
                break t;
              }
            }
            throw e = mt(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return Qs(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 1:
        return l = e.type, i = Hl(
          l,
          e.pendingProps
        ), Kd(
          t,
          e,
          l,
          i,
          a
        );
      case 3:
        t: {
          if (Kl(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          l = e.pendingProps;
          var n = e.memoizedState;
          i = n.element, gs(t, e), yn(e, l, null, a);
          var u = e.memoizedState;
          if (l = u.cache, Fa(e, Wt, l), l !== n.cache && fs(
            e,
            [Wt],
            a,
            !0
          ), pn(), l = u.element, n.isDehydrated)
            if (n = {
              element: l,
              isDehydrated: !1,
              cache: u.cache
            }, e.updateQueue.baseState = n, e.memoizedState = n, e.flags & 256) {
              e = Jd(
                t,
                e,
                l,
                a
              );
              break t;
            } else if (l !== i) {
              i = Fe(
                Error(r(424)),
                e
              ), dn(i), e = Jd(
                t,
                e,
                l,
                a
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Ht = ea(t.firstChild), se = e, ft = !0, Ja = null, Pe = !0, a = kf(
                e,
                null,
                l,
                a
              ), e.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (Al(), l === i) {
              e = Ga(
                t,
                e,
                a
              );
              break t;
            }
            ie(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return yi(t, e), t === null ? (a = Eh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : ft || (e.stateNode = lh(
          e.type,
          e.pendingProps,
          da.current,
          e
        )) : e.memoizedState = Eh(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ki(e), t === null && ft && (l = e.stateNode = xh(
          e.type,
          e.pendingProps,
          da.current
        ), se = e, Pe = !0, i = Ht, fl(e.type) ? (Kr = i, Ht = ea(l.firstChild)) : Ht = i), ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), yi(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ft && ((i = l = Ht) && (l = $0(
          l,
          e.type,
          e.pendingProps,
          Pe
        ), l !== null ? (e.stateNode = l, se = e, Ht = ea(l.firstChild), Pe = !1, i = !0) : i = !1), i || $a(e)), ki(e), i = e.type, n = e.pendingProps, u = t !== null ? t.memoizedProps : null, l = n.children, Gr(i, n) ? l = null : u !== null && Gr(i, u) && (e.flags |= 32), e.memoizedState !== null && (i = Ns(
          t,
          e,
          Qv,
          null,
          null,
          a
        ), Hi._currentValue = i), yi(t, e), ie(t, e, l, a), e.child;
      case 6:
        return t === null && ft && ((t = a = Ht) && (a = F0(
          a,
          e.pendingProps,
          Pe
        ), a !== null ? (e.stateNode = a, se = e, Ht = null, t = !0) : t = !1), t || $a(e)), null;
      case 13:
        return $d(t, e, a);
      case 4:
        return Kl(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = Ul(
          e,
          null,
          l,
          a
        ) : ie(t, e, l, a), e.child;
      case 11:
        return qd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return l = e.pendingProps, yi(t, e), ie(t, e, l, a), e.child;
      case 8:
        return ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return Wd(t, e, a);
      case 9:
        return i = e.type._context, l = e.pendingProps.children, _l(e), i = de(i), l = l(i), e.flags |= 1, ie(t, e, l, a), e.child;
      case 14:
        return Yd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return Vd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return Fs(t, e, a);
      case 31:
        return Pv(t, e, a);
      case 22:
        return kd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return _l(e), l = de(Wt), t === null ? (i = hs(), i === null && (i = Bt, n = ds(), i.pooledCache = n, n.refCount++, n !== null && (i.pooledCacheLanes |= a), i = n), e.memoizedState = { parent: l, cache: i }, vs(e), Fa(e, Wt, i)) : ((t.lanes & a) !== 0 && (gs(t, e), yn(e, null, null, a), pn()), i = t.memoizedState, n = e.memoizedState, i.parent !== l ? (i = { parent: l, cache: l }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), Fa(e, Wt, l)) : (l = n.cache, Fa(e, Wt, l), l !== i.cache && fs(
          e,
          [Wt],
          a,
          !0
        ))), ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ft && xu(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : yi(t, e), ie(t, e, l.children, a), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function La(t) {
    t.flags |= 4;
  }
  function Ws(t, e, a, l, i) {
    var n;
    if ((n = (t.mode & 32) !== 0) && (n = a === null ? jh(e, l) : jh(e, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), n) {
      if (t.flags |= 16777216, (i & 335544128) === i)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Dm()) t.flags |= 8192;
        else
          throw Dl = Au, bs;
    } else t.flags &= -16777217;
  }
  function tm(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !zh(e))
      if (Dm()) t.flags |= 8192;
      else
        throw Dl = Au, bs;
  }
  function Zu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Ao() : 536870912, t.lanes |= e, Ei |= e);
  }
  function Nn(t, e) {
    if (!ft)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = t.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t.tail = null : a.sibling = null;
      }
  }
  function Gt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
    if (e)
      for (var i = t.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags & 1206910976, l |= i.flags & 1206910976, i.return = t, i = i.sibling;
    else
      for (i = t.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = t, i = i.sibling;
    return t.subtreeFlags |= l, t.childLanes = a, e;
  }
  function a0(t, e, a) {
    var l = e.pendingProps;
    switch (cs(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Gt(e), null;
      case 1:
        return Gt(e), null;
      case 3:
        return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Ua(Wt), ka(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (di(e) ? La(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, rs())), Gt(e), null;
      case 26:
        var i = e.type, n = e.memoizedState;
        return t === null ? (La(e), n !== null ? (Gt(e), tm(e, n)) : (Gt(e), Ws(
          e,
          i,
          null,
          l,
          a
        ))) : n ? n !== t.memoizedState ? (La(e), Gt(e), tm(e, n)) : (Gt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && La(e), Gt(e), Ws(
          e,
          i,
          t,
          l,
          a
        )), null;
      case 27:
        if (Jl(e), a = da.current, i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && La(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ke.current, di(e) ? Mf(e) : (t = xh(i, l, a), e.stateNode = t, La(e));
        }
        return Gt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Jl(e), i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && La(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          if (n = Ke.current, di(e))
            Mf(e);
          else {
            var u = Bn(
              da.current
            );
            switch (n) {
              case 1:
                n = u.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                n = u.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    n = u.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    n = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    n = u.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof l.is == "string" ? u.createElement("select", {
                      is: l.is
                    }) : u.createElement("select"), l.multiple ? n.multiple = !0 : l.size && (n.size = l.size);
                    break;
                  default:
                    n = typeof l.is == "string" ? u.createElement(i, { is: l.is }) : u.createElement(i);
                }
            }
            n[fe] = e, n[Oe] = l;
            t: for (u = e.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6)
                n.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                u.child.return = u, u = u.child;
                continue;
              }
              if (u === e) break t;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === e)
                  break t;
                u = u.return;
              }
              u.sibling.return = u.return, u = u.sibling;
            }
            e.stateNode = n;
            t: switch (ve(n, i, l), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && La(e);
          }
        }
        return Gt(e), e.subtreeFlags &= -33554433, Ws(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          a
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== l && La(e);
        else {
          if (typeof l != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = da.current, di(e)) {
            if (t = e.stateNode, a = e.memoizedProps, l = null, i = se, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  l = i.memoizedProps;
              }
            t[fe] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Pm(t.nodeValue, a)), t || $a(e, !0);
          } else
            t = Bn(t).createTextNode(
              l
            ), t[fe] = e, e.stateNode = t;
        }
        return Gt(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = di(e), a !== null) {
            if (t === null) {
              if (!l) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[fe] = e;
            } else
              Al(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), t = !1;
          } else
            a = rs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Gt(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (i = di(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!i) throw Error(r(318));
              if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(r(317));
              i[fe] = e;
            } else
              Al(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), i = !1;
          } else
            i = rs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
        }
        return Le(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), n = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (n = l.memoizedState.cachePool.pool), n !== i && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Zu(e, e.updateQueue), Gt(e), null);
      case 4:
        return ka(), t === null && wr(e.stateNode.containerInfo), e.flags |= 67108864, Gt(e), null;
      case 10:
        return Ua(e.type), Gt(e), null;
      case 19:
        if (Cs(e), l = e.memoizedState, l === null) return Gt(e), null;
        if (i = (e.flags & 128) !== 0, n = l.rendering, n === null)
          if (i) Nn(l, !1);
          else {
            if (Zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (n = Ru(t), n !== null) {
                  for (e.flags |= 128, Nn(l, !1), t = n.updateQueue, e.updateQueue = t, Zu(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    Af(a, t), a = a.sibling;
                  return xn(
                    e,
                    he.current & 1 | 2
                  ), ft && wa(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && xe() > ic && (e.flags |= 128, i = !0, Nn(l, !1), e.lanes = 4194304);
          }
        else {
          if (!i)
            if (t = Ru(n), t !== null) {
              if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, Zu(e, t), Nn(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !n.alternate && !ft)
                return Gt(e), null;
            } else
              2 * xe() - l.renderingStartTime > ic && a !== 536870912 && (e.flags |= 128, i = !0, Nn(l, !1), e.lanes = 4194304);
          l.isBackwards ? (n.sibling = e.child, e.child = n) : (t = l.last, t !== null ? t.sibling = n : e.child = n, l.last = n);
        }
        if (l.tail !== null) {
          t = l.tail;
          t: {
            for (a = t; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break t;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = xe(), t.sibling = null, n = he.current, n = i ? n & 1 | 2 : n & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || ft ? xn(e, n) : (a = n, Ot(me, e), Ot(he, a), pe === null && (pe = e)), ft && wa(e, l.treeForkCount), t;
        }
        return Gt(e), null;
      case 22:
      case 23:
        return Le(e), Ss(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (Gt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Gt(e), a = e.updateQueue, a !== null && Zu(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && le(Ml), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Ua(Wt), Gt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Gt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function l0(t, e) {
    switch (cs(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Ua(Wt), ka(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Jl(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Le(e), e.alternate === null)
            throw Error(r(340));
          Al();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Le(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          Al();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Cs(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return ka(), null;
      case 10:
        return Ua(e.type), null;
      case 22:
      case 23:
        return Le(e), Ss(), t !== null && le(Ml), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Ua(Wt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function em(t, e) {
    switch (cs(e), e.tag) {
      case 3:
        Ua(Wt), ka();
        break;
      case 26:
      case 27:
      case 5:
        Jl(e);
        break;
      case 4:
        ka();
        break;
      case 31:
        e.memoizedState !== null && Le(e);
        break;
      case 13:
        Le(e);
        break;
      case 19:
        Cs(e);
        break;
      case 10:
        Ua(e.type);
        break;
      case 22:
      case 23:
        Le(e), Ss(), t !== null && le(Ml);
        break;
      case 24:
        Ua(Wt);
    }
  }
  function On(t, e) {
    try {
      var a = e.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var n = a.create, u = a.inst;
            l = n(), u.destroy = l;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (s) {
      Rt(e, e.return, s);
    }
  }
  function il(t, e, a) {
    try {
      var l = e.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var n = i.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            var u = l.inst, s = u.destroy;
            if (s !== void 0) {
              u.destroy = void 0, i = e;
              var m = a, S = s;
              try {
                S();
              } catch (A) {
                Rt(
                  i,
                  m,
                  A
                );
              }
            }
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (A) {
      Rt(e, e.return, A);
    }
  }
  function am(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        Xf(e, a);
      } catch (l) {
        Rt(t, t.return, l);
      }
    }
  }
  function lm(t, e, a) {
    a.props = Hl(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Rt(t, e, l);
    }
  }
  function ga(t, e) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            var i = t.stateNode, n = _a(t.memoizedProps, i);
            (i.ref === null || i.ref.name !== n) && (i.ref = oh(n)), l = i.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var u = new Qe(t);
              p(
                t.child,
                !1,
                K0,
                u,
                void 0,
                void 0
              ), t.stateNode = u;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
      }
    } catch (s) {
      Rt(t, e, s);
    }
  }
  function be(t, e) {
    var a = t.ref, l = t.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (i) {
          Rt(t, e, i);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (i) {
          Rt(t, e, i);
        }
      else a.current = null;
  }
  function Ku(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var a = 0; a < e.length; a++)
        vh(
          t.stateNode,
          e[a]
        );
  }
  function im(t) {
    for (var e = t.return; e !== null && (tr(e) && vh(t.stateNode, e.stateNode), !Ps(e)); )
      e = e.return;
  }
  function An(t) {
    for (var e = t.return; e !== null && (tr(e) && J0(t.stateNode, e.stateNode), !Ps(e)); )
      e = e.return;
  }
  function Ps(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function tr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function er(t) {
    var e = t.type, a = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break t;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (i) {
      Rt(t, t.return, i);
    }
  }
  function ar(t, e, a) {
    try {
      var l = t.stateNode;
      z0(l, t.type, a, e), l[Oe] = e;
    } catch (i) {
      Rt(t, t.return, i);
    }
  }
  function nm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && fl(t.type) || t.tag === 4;
  }
  function lr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || nm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && fl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ir(t, e, a, l) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(i, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(i), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = ha)), Ku(t, l), Ct = !0;
    else if (i !== 4 && (i === 27 && (Ku(t, l), l = null, fl(t.type) && (a = t.stateNode, e = null)), t = t.child, t !== null))
      for (ir(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        ir(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Ju(t, e, a, l) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? a.insertBefore(i, e) : a.appendChild(i), Ku(t, l), Ct = !0;
    else if (i !== 4 && (i === 27 && (Ku(t, l), l = null, fl(t.type) && (a = t.stateNode)), t = t.child, t !== null))
      for (Ju(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Ju(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function um(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, i = e.attributes; i.length; )
        e.removeAttributeNode(i[0]);
      ve(e, l, a), e[fe] = t, e[Oe] = a;
    } catch (n) {
      Rt(t, t.return, n);
    }
  }
  var $u = !1, qe = null;
  function cm(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && ($u = !0);
  }
  var pa = null;
  function sm() {
    var t = pa;
    return pa = null, t;
  }
  var je = 0;
  function xi(t, e, a, l, i) {
    return je = 0, rm(
      t.child,
      e,
      a,
      l,
      i
    );
  }
  function rm(t, e, a, l, i) {
    for (var n = !1; t !== null; ) {
      if (t.tag === 5) {
        var u = t.stateNode;
        if (l !== null) {
          var s = Yr(u);
          l.push(s), s.view && (n = !0);
        } else
          n || Yr(u).view && (n = !0);
        $u = !0, sh(
          u,
          je === 0 ? e : e + "_" + je,
          a
        ), je++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i || rm(
        t.child,
        e,
        a,
        l,
        i
      ) && (n = !0));
      t = t.sibling;
    }
    return n;
  }
  function ya(t, e) {
    for (; t !== null; )
      t.tag === 5 ? rh(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ya(
        t.child,
        e
      )), t = t.sibling;
  }
  function Fu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Fu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var a = e.name;
          e = Ra(e.default, e.share), e !== "none" && (xi(
            t,
            a,
            e,
            null,
            !1
          ) || ya(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function nr(t, e) {
    if (t.tag === 30) {
      var a = t.stateNode, l = t.memoizedProps, i = _a(l, a), n = Ra(
        l.default,
        a.paired ? l.share : l.enter
      );
      n !== "none" ? xi(t, i, n, null, !1) ? (Fu(t), a.paired || e || ji(t, l.onEnter)) : ya(t.child, !1) : Fu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        nr(t, e), t = t.sibling;
    else Fu(t);
  }
  function ur(t) {
    if (qe !== null && qe.size !== 0) {
      var e = qe;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var a = t.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var i = e.get(l);
                if (i !== void 0) {
                  var n = Ra(
                    a.default,
                    a.share
                  );
                  if (n !== "none" && (xi(
                    t,
                    l,
                    n,
                    null,
                    !1
                  ) ? (n = t.stateNode, i.paired = n, n.paired = i, ji(t, a.onShare)) : ya(t.child, !1)), e.delete(l), e.size === 0) break;
                }
              }
            }
            ur(t);
          }
          t = t.sibling;
        }
    }
  }
  function cr(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, a = _a(e, t.stateNode), l = qe !== null ? qe.get(a) : void 0, i = Ra(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      i !== "none" && (xi(t, a, i, null, !1) ? l !== void 0 ? (i = t.stateNode, l.paired = i, i.paired = l, qe.delete(a), ji(t, e.onShare)) : ji(t, e.onExit) : ya(t.child, !1)), qe !== null && ur(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        cr(t), t = t.sibling;
    else
      qe !== null && ur(t);
  }
  function om(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = _a(e, t.stateNode);
        e = Ra(e.default, e.update), t.flags &= -5, e !== "none" && xi(
          t,
          a,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && om(t);
      t = t.sibling;
    }
  }
  function sr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ya(t.child, !1));
          }
          sr(t);
        }
        t = t.sibling;
      }
  }
  function Iu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ya(t.child, !1), sr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Iu(t), t = t.sibling;
    else sr(t);
  }
  function fm(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ya(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && fm(t), t = t.sibling;
  }
  function rr(t, e, a, l, i, n, u) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (n !== null && je < n.length) {
          var S = n[je], A = Yr(m);
          (S.view || A.view) && (s = !0);
          var _;
          if (_ = (t.flags & 4) === 0)
            if (A.clip) _ = !0;
            else {
              _ = S.rect;
              var y = A.rect;
              _ = _.y !== y.y || _.x !== y.x || _.height !== y.height || _.width !== y.width;
            }
          _ && (t.flags |= 4), A.abs ? A = !S.abs : (S = S.rect, A = A.rect, A = S.height !== A.height || S.width !== A.width), A && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && sh(
          m,
          je === 0 ? a : a + "_" + je,
          i
        ), s && (t.flags & 4) !== 0 || (pa === null && (pa = []), pa.push(
          m,
          je === 0 ? l : l + "_" + je,
          e.memoizedProps
        )), je++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u ? t.flags |= e.flags & 32 : rr(
        t,
        e.child,
        a,
        l,
        i,
        n,
        u
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function dm(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var a = t.memoizedProps, l = t.stateNode, i = _a(a, l), n = Ra(a.default, a.update), u;
        u = t.memoizedState, t.memoizedState = null, l = t;
        var s = t.child;
        je = 0, i = rr(
          l,
          s,
          i,
          i,
          n,
          u,
          !1
        ), (t.flags & 4) !== 0 && i && ji(t, a.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && dm(t);
      t = t.sibling;
    }
  }
  var re = !1, jt = !1, xa = !1, or = !1, mm = typeof WeakSet == "function" ? WeakSet : Set, oe = null, Sa = !1, jn = !1, Wu = !1, fr = !1;
  function i0(t, e, a) {
    if (t = t.containerInfo, Br = Gi, t = gf(t), Ic(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var i = l.getSelection && l.getSelection();
          if (i && i.rangeCount !== 0) {
            l = i.anchorNode;
            var n = i.anchorOffset, u = i.focusNode;
            i = i.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break t;
            }
            var s = 0, m = -1, S = -1, A = 0, _ = 0, y = t, C = null;
            e: for (; ; ) {
              for (var L; y !== l || n !== 0 && y.nodeType !== 3 || (m = s + n), y !== u || i !== 0 && y.nodeType !== 3 || (S = s + i), y.nodeType === 3 && (s += y.nodeValue.length), (L = y.firstChild) !== null; )
                C = y, y = L;
              for (; ; ) {
                if (y === t) break e;
                if (C === l && ++A === n && (m = s), C === u && ++_ === i && (S = s), (L = y.nextSibling) !== null) break;
                y = C, C = y.parentNode;
              }
              y = L;
            }
            l = m === -1 || S === -1 ? null : { start: m, end: S };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Hr = { focusedElem: t, selectionRange: l }, Gi = !1, a = (a & 335544064) === a, oe = e, e = a ? 9270 : 1024; oe !== null; ) {
      if (t = oe, a && (l = t.deletions, l !== null))
        for (n = 0; n < l.length; n++)
          a && cr(l[n]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        a && cm(t), Pu(a);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && cr(l), Pu(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && cm(t), Pu(a);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, oe = l) : (a && om(t), Pu(a));
      }
    }
    qe = null;
  }
  function Pu(t) {
    for (; oe !== null; ) {
      var e = oe, a = t, l = e.alternate, i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && l !== null) {
            a = void 0, i = l.memoizedProps, l = l.memoizedState;
            var n = e.stateNode;
            try {
              var u = Hl(
                e.type,
                i
              );
              a = n.getSnapshotBeforeUpdate(
                u,
                l
              ), n.__reactInternalSnapshotBeforeUpdate = a;
            } catch (s) {
              Rt(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (l = e.stateNode.containerInfo, a = l.nodeType, a === 9)
              Qr(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Qr(l);
                  break;
                default:
                  l.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a && l !== null && (a = _a(
            l.memoizedProps,
            l.stateNode
          ), i = e.memoizedProps, i = Ra(i.default, i.update), i !== "none" && xi(
            l,
            a,
            i,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(r(163));
      }
      if (l = e.sibling, l !== null) {
        l.return = e.return, oe = l;
        break;
      }
      oe = e.return;
    }
  }
  function hm(t, e, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ta(t, a), l & 4 && On(5, a);
        break;
      case 1:
        if (Ta(t, a), l & 4)
          if (t = a.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (u) {
              Rt(a, a.return, u);
            }
          else {
            var i = Hl(
              a.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                i,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (u) {
              Rt(
                a,
                a.return,
                u
              );
            }
          }
        l & 64 && am(a), l & 512 && ga(a, a.return);
        break;
      case 3:
        if (Ta(t, a), l & 64 && (t = a.updateQueue, t !== null)) {
          if (e = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode;
                break;
              case 1:
                e = a.child.stateNode;
            }
          try {
            Xf(t, e);
          } catch (u) {
            Rt(a, a.return, u);
          }
        }
        break;
      case 27:
        e === null && l & 4 && um(a);
      case 26:
      case 5:
        Ta(t, a), e === null && l & 4 && er(a), l & 512 && ga(a, a.return);
        break;
      case 12:
        Ta(t, a);
        break;
      case 31:
        Ta(t, a), l & 4 && pm(t, a);
        break;
      case 13:
        Ta(t, a), l & 4 && ym(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = v0.bind(
          null,
          a
        ), I0(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || re, !l) {
          var n = e !== null && e.memoizedState !== null || jt;
          e = re, i = jt, re = l, (jt = n) && !i ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), sa(
            t,
            a,
            l
          )) : Ta(t, a), re = e, jt = i;
        }
        break;
      case 30:
        Ta(t, a), l & 512 && ga(a, a.return);
        break;
      case 7:
        l & 512 && ga(a, a.return);
      default:
        Ta(t, a);
    }
  }
  function dr(t, e) {
    for (t = t.child; t !== null; )
      bm(t, e), t = t.sibling;
  }
  function bm(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var a = t.stateNode;
          if (e) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var i = t.stateNode, n = t.memoizedProps.style, u = n != null && n.hasOwnProperty("display") ? n.display : null;
            i.style.display = u == null || typeof u == "boolean" ? "" : ("" + u).trim();
          }
        } catch (m) {
          Rt(t, t.return, m);
        }
        mr(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ct = !0;
        } catch (m) {
          Rt(t, t.return, m);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? ch(s, !0) : ch(t.stateNode, !1);
        } catch (m) {
          Rt(t, t.return, m);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && dr(t, e);
        break;
      default:
        dr(t, e);
    }
  }
  function mr(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var a = t, l = e;
          switch (a.tag) {
            case 4:
              bm(a, l);
              break t;
            case 22:
              a.memoizedState === null && mr(a, l);
              break t;
            default:
              mr(a, l);
          }
        }
        t = t.sibling;
      }
  }
  function vm(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, vm(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && iu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var kt = null, ze = !1;
  function ua(t, e, a) {
    for (a = a.child; a !== null; )
      gm(t, e, a), a = a.sibling;
  }
  function gm(t, e, a) {
    if (Ue && typeof Ue.onCommitFiberUnmount == "function")
      try {
        Ue.onCommitFiberUnmount(Fi, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        jt || be(a, e), ua(
          t,
          e,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !jt && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        jt || be(a, e), An(a);
        var l = kt, i = ze;
        fl(a.type) && (kt = a.stateNode, ze = !1), ua(
          t,
          e,
          a
        ), Sh(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), kt = l, ze = i;
        break;
      case 5:
        jt || be(a, e), An(a);
      case 6:
        if (a.tag === 6 && An(a), l = kt, i = ze, kt = null, ua(
          t,
          e,
          a
        ), kt = l, ze = i, kt !== null)
          if (ze)
            try {
              (kt.nodeType === 9 ? kt.body : kt.nodeName === "HTML" ? kt.ownerDocument.body : kt).removeChild(a.stateNode), Ct = !0;
            } catch (n) {
              Rt(
                a,
                e,
                n
              );
            }
          else
            try {
              kt.removeChild(a.stateNode), Ct = !0;
            } catch (n) {
              Rt(
                a,
                e,
                n
              );
            }
        break;
      case 18:
        kt !== null && (ze ? (t = kt, uh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), Li(t)) : uh(kt, a.stateNode));
        break;
      case 4:
        l = kt, i = ze, kt = a.stateNode.containerInfo, ze = !0, ua(
          t,
          e,
          a
        ), kt = l, ze = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        il(2, a, e), jt || il(4, a, e), ua(
          t,
          e,
          a
        );
        break;
      case 1:
        jt || (be(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && lm(
          a,
          e,
          l
        )), ua(
          t,
          e,
          a
        );
        break;
      case 21:
        ua(
          t,
          e,
          a
        );
        break;
      case 22:
        jt = (l = jt) || a.memoizedState !== null, ua(
          t,
          e,
          a
        ), jt = l;
        break;
      case 30:
        be(a, e), ua(
          t,
          e,
          a
        );
        break;
      case 7:
        jt || be(a, e), ua(
          t,
          e,
          a
        );
        break;
      default:
        ua(
          t,
          e,
          a
        );
    }
  }
  function pm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Li(t);
      } catch (a) {
        Rt(e, e.return, a);
      }
    }
  }
  function ym(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Li(t);
      } catch (a) {
        Rt(e, e.return, a);
      }
  }
  function n0(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new mm()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new mm()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function tc(t, e) {
    var a = n0(t);
    e.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var i = g0.bind(null, t, l);
        l.then(i, i);
      }
    });
  }
  function Ce(t, e, a) {
    var l = e.deletions;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var n = l[i], u = t, s = e, m = s;
        t: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (fl(m.type)) {
                kt = m.stateNode, ze = !1;
                break t;
              }
              break;
            case 5:
              kt = m.stateNode, ze = !1;
              break t;
            case 3:
            case 4:
              kt = m.stateNode.containerInfo, ze = !0;
              break t;
          }
          m = m.return;
        }
        if (kt === null) throw Error(r(160));
        gm(u, s, n), kt = null, ze = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        xm(e, t, a), e = e.sibling;
  }
  var ca = null;
  function xm(t, e, a) {
    var l = t.alternate, i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var n = 0; n < l.length; n++) {
            var u = l[n];
            u.ref.impl = u.nextImpl;
          }
        Ce(e, t, a), Ee(t), i & 4 && (il(3, t, t.return), On(3, t), il(5, t, t.return));
        break;
      case 1:
        Ce(e, t, a), Ee(t), i & 512 && (jt || l === null || be(l, l.return)), i & 64 && re && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        if (n = ca, Ce(e, t, a), Ee(t), i & 512 && (jt || l === null || be(l, l.return)), i & 4)
          if (i = l !== null ? l.memoizedState : null, a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null)
                if (re)
                  t.stateNode = lh(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, a = t.memoizedProps, i = n.ownerDocument || n;
                    e: switch (e) {
                      case "title":
                        l = i.getElementsByTagName("title")[0], (!l || l[Pi] || l[fe] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = i.createElement(e), i.head.insertBefore(
                          l,
                          i.querySelector("head > title")
                        )), ve(l, e, a), l[fe] = t, ce(l), e = l;
                        break t;
                      case "link":
                        if (n = Ah(
                          "link",
                          "href",
                          i
                        ).get(e + (a.href || ""))) {
                          for (u = 0; u < n.length; u++)
                            if (l = n[u], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              n.splice(u, 1);
                              break e;
                            }
                        }
                        l = i.createElement(e), ve(l, e, a), i.head.appendChild(l);
                        break;
                      case "meta":
                        if (n = Ah(
                          "meta",
                          "content",
                          i
                        ).get(e + (a.content || ""))) {
                          for (u = 0; u < n.length; u++)
                            if (l = n[u], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              n.splice(u, 1);
                              break e;
                            }
                        }
                        l = i.createElement(e), ve(l, e, a), i.head.appendChild(l);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    l[fe] = t, ce(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                re || Ir(n, t.type, t.stateNode);
            else
              t.stateNode = Oh(
                n,
                a,
                t.memoizedProps
              );
          else
            i !== a ? (i === null ? (e = l.stateNode, e === null || jt || e.parentNode.removeChild(e)) : i.count--, a === null ? re || Ir(n, t.type, t.stateNode) : Oh(n, a, t.memoizedProps)) : a === null && t.stateNode !== null && ar(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Ce(e, t, a), Ee(t), i & 512 && (jt || l === null || be(l, l.return)), l !== null && i & 4 && ar(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (n = xa, xa = !1, Ce(e, t, a), xa = n, Ee(t), i & 512 && (jt || l === null || be(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            ei(e, ""), Ct = !0;
          } catch (A) {
            Rt(t, t.return, A);
          }
        }
        i & 4 && t.stateNode != null && (e = t.memoizedProps, ar(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), i & 1024 && (or = !0);
        break;
      case 6:
        if (Ce(e, t, a), Ee(t), i & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = e, Ct = !0;
          } catch (A) {
            Rt(t, t.return, A);
          }
        }
        break;
      case 3:
        if (Ct = !1, bc = null, n = ca, ca = Hn(e.containerInfo), Ce(e, t, a), ca = n, Ee(t), i & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Li(e.containerInfo);
          } catch (A) {
            Rt(t, t.return, A);
          }
        or && (or = !1, Sm(t)), Ct = !1;
        break;
      case 4:
        i = xa, xa = re, l = qo(), n = ca, ca = Hn(
          t.stateNode.containerInfo
        ), Ce(e, t, a), Ee(t), ca = n, Ct && jn && (Wu = !0), Ct = l, xa = i;
        break;
      case 12:
        Ce(e, t, a), Ee(t);
        break;
      case 31:
        Ce(e, t, a), Ee(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, tc(t, e)));
        break;
      case 13:
        Ce(e, t, a), Ee(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (lc = xe()), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, tc(t, e)));
        break;
      case 22:
        n = t.memoizedState !== null, u = l !== null && l.memoizedState !== null;
        var s = re, m = jt, S = xa;
        re = s || n, xa = S || n, jt = m || u, Ce(e, t, a), jt = m, xa = S, re = s, Ee(t), i & 8192 && (e = t.stateNode, e._visibility = n ? e._visibility & -2 : e._visibility | 1, !n || l === null || u || re || jt || (e = u || jt, a = re, l = jt, re = n || re, jt = e, nl(t, 2), re = a, jt = l), !n && xa || dr(t, n)), i & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, tc(t, a))));
        break;
      case 19:
        Ce(e, t, a), Ee(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, tc(t, e)));
        break;
      case 30:
        i & 512 && (jt || l === null || be(l, l.return)), i = qo(), n = jn, u = (a & 335544064) === a, s = t.memoizedProps, jn = u && Ra(
          s.default,
          s.update
        ) !== "none", Ce(e, t, a), Ee(t), u && l !== null && Ct && (t.flags |= 4), jn = n, Ct = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (jt || l === null || be(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        Ce(e, t, a), Ee(t);
    }
  }
  function Ee(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (nm(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var i = t.return; i !== null; ) {
          if (tr(i)) {
            var n = i.stateNode;
            l === null ? l = [n] : l.push(n);
          }
          if (Ps(i)) break;
          i = i.return;
        }
        var u = l;
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var s = a.stateNode, m = lr(t);
            Ju(
              t,
              m,
              s,
              u
            );
            break;
          case 5:
            var S = a.stateNode;
            a.flags & 32 && (ei(S, ""), a.flags &= -33);
            var A = lr(t);
            Ju(
              t,
              A,
              S,
              u
            );
            break;
          case 3:
          case 4:
            var _ = a.stateNode.containerInfo, y = lr(t);
            ir(
              t,
              y,
              _,
              u
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (C) {
        Rt(t, t.return, C);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Sm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Sm(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Gi = !0, e.reset(), Gi = !1), t = t.sibling;
      }
  }
  function Si(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Tm(e, t), e = e.sibling;
    else dm(e);
  }
  function Tm(t, e) {
    var a = t.alternate;
    if (a === null) nr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (fr = Sa = !1, sm(), Si(e, t), !Sa && !Wu) {
            if (t = pa, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                a = t[l];
                var i = t[l + 1];
                rh(a, t[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), fr = !0;
          }
          pa = null;
          break;
        case 5:
          Si(e, t);
          break;
        case 4:
          l = Sa, Sa = !1, Si(e, t), Sa && (Wu = !0), Sa = l;
          break;
        case 22:
          t.memoizedState === null && (a.memoizedState !== null ? nr(t, !1) : Si(e, t));
          break;
        case 30:
          l = Sa, i = sm(), Sa = !1, Si(e, t), Sa && (t.flags |= 4);
          var n = t.memoizedProps, u = t.stateNode;
          e = _a(n, u), u = _a(a.memoizedProps, u);
          var s = Ra(n.default, n.update);
          s === "none" ? e = !1 : (n = a.memoizedState, a.memoizedState = null, a = t.child, je = 0, e = rr(
            t,
            a,
            e,
            u,
            s,
            n,
            !0
          ), je !== (n === null ? 0 : n.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ji(
            t,
            t.memoizedProps.onUpdate
          ), pa = i) : i !== null && (i.push.apply(i, pa), pa = i), Sa = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Si(e, t);
      }
  }
  function Ta(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        hm(t, e.alternate, e), e = e.sibling;
  }
  function nl(t, e) {
    for (t = t.child; t !== null; ) {
      var a = t, l = e;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          il(4, a, a.return), nl(
            a,
            l
          );
          break;
        case 1:
          be(a, a.return);
          var i = a.stateNode;
          typeof i.componentWillUnmount == "function" && lm(
            a,
            a.return,
            i
          ), nl(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Sh(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          be(a, a.return), a.tag !== 5 && a.tag !== 27 || An(a), nl(
            a,
            l
          );
          break;
        case 6:
          An(a);
          break;
        case 26:
          be(a, a.return), i = a.stateNode, a.memoizedState !== null || i === null || jt || i.parentNode.removeChild(i), nl(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && nl(
            a,
            l
          );
          break;
        case 30:
          be(a, a.return), nl(
            a,
            l
          );
          break;
        case 7:
          be(a, a.return);
        default:
          nl(
            a,
            l
          );
      }
      t = t.sibling;
    }
  }
  function sa(t, e, a) {
    for (a = (e.subtreeFlags & 8772) !== 0 ? a : a & -2, e = e.child; e !== null; ) {
      var l = e.alternate, i = t, n = e, u = n.flags, s = (a & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          sa(
            i,
            n,
            a
          ), On(4, n);
          break;
        case 1:
          if (sa(
            i,
            n,
            a
          ), l = n, i = l.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (A) {
              Rt(l, l.return, A);
            }
          if (l = n, i = l.updateQueue, i !== null) {
            var m = l.stateNode;
            try {
              var S = i.shared.hiddenCallbacks;
              if (S !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < S.length; i++)
                  Qf(S[i], m);
            } catch (A) {
              Rt(l, l.return, A);
            }
          }
          s && u & 64 && am(n), ga(n, n.return);
          break;
        case 27:
          (a & 2) !== 0 && um(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || im(n), sa(
            i,
            n,
            a
          ), s && l === null && u & 4 && er(n), ga(n, n.return);
          break;
        case 6:
          im(n);
          break;
        case 26:
          m = n.stateNode, n.memoizedState !== null || m === null || re || Ir(
            Hn(m.ownerDocument),
            n.type,
            m
          ), sa(
            i,
            n,
            a
          ), s && l === null && u & 4 && er(n), ga(n, n.return);
          break;
        case 12:
          sa(
            i,
            n,
            a
          );
          break;
        case 31:
          sa(
            i,
            n,
            a
          ), s && u & 4 && pm(i, n);
          break;
        case 13:
          sa(
            i,
            n,
            a
          ), s && u & 4 && ym(i, n);
          break;
        case 22:
          n.memoizedState === null && sa(
            i,
            n,
            a
          ), ga(n, n.return);
          break;
        case 30:
          sa(
            i,
            n,
            a
          ), ga(n, n.return);
          break;
        case 7:
          ga(n, n.return);
        default:
          sa(
            i,
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function hr(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && mn(a));
  }
  function br(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && mn(t));
  }
  function ta(t, e, a, l) {
    var i = (a & 335544064) === a;
    if (e.subtreeFlags & (i ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Cm(
          t,
          e,
          a,
          l
        ), e = e.sibling;
    else i && fm(e);
  }
  function Cm(t, e, a, l) {
    var i = (a & 335544064) === a;
    i && e.alternate === null && e.return !== null && e.return.alternate !== null && Iu(e);
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ta(
          t,
          e,
          a,
          l
        ), n & 2048 && On(9, e);
        break;
      case 1:
        ta(
          t,
          e,
          a,
          l
        );
        break;
      case 3:
        ta(
          t,
          e,
          a,
          l
        ), i && fr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), n & 2048 && (n = null, e.alternate !== null && (n = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== n && (e.refCount++, n != null && mn(n)));
        break;
      case 12:
        if (n & 2048) {
          ta(
            t,
            e,
            a,
            l
          ), n = e.stateNode;
          try {
            var u = e.memoizedProps, s = u.id, m = u.onPostCommit;
            typeof m == "function" && m(
              s,
              e.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (S) {
            Rt(e, e.return, S);
          }
        } else
          ta(
            t,
            e,
            a,
            l
          );
        break;
      case 31:
        ta(
          t,
          e,
          a,
          l
        );
        break;
      case 13:
        ta(
          t,
          e,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, s = e.alternate, e.memoizedState !== null ? (i && s !== null && s.memoizedState === null && Iu(s), u._visibility & 2 ? ta(
          t,
          e,
          a,
          l
        ) : zn(
          t,
          e
        )) : (i && s !== null && s.memoizedState !== null && Iu(e), u._visibility & 2 ? ta(
          t,
          e,
          a,
          l
        ) : (u._visibility |= 2, Ti(
          t,
          e,
          a,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && hr(s, e);
        break;
      case 24:
        ta(
          t,
          e,
          a,
          l
        ), n & 2048 && br(e.alternate, e);
        break;
      case 30:
        i && (n = e.alternate, n !== null && (ya(n.child, !0), ya(e.child, !0))), ta(
          t,
          e,
          a,
          l
        );
        break;
      default:
        ta(
          t,
          e,
          a,
          l
        );
    }
  }
  function Ti(t, e, a, l, i) {
    for (i = i && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var n = t, u = e, s = a, m = l, S = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ti(
            n,
            u,
            s,
            m,
            i
          ), On(8, u);
          break;
        case 23:
          break;
        case 22:
          var A = u.stateNode;
          u.memoizedState !== null ? A._visibility & 2 ? Ti(
            n,
            u,
            s,
            m,
            i
          ) : zn(
            n,
            u
          ) : (A._visibility |= 2, Ti(
            n,
            u,
            s,
            m,
            i
          )), i && S & 2048 && hr(
            u.alternate,
            u
          );
          break;
        case 24:
          Ti(
            n,
            u,
            s,
            m,
            i
          ), i && S & 2048 && br(u.alternate, u);
          break;
        default:
          Ti(
            n,
            u,
            s,
            m,
            i
          );
      }
      e = e.sibling;
    }
  }
  function zn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t, l = e, i = l.flags;
        switch (l.tag) {
          case 22:
            zn(a, l), i & 2048 && hr(
              l.alternate,
              l
            );
            break;
          case 24:
            zn(a, l), i & 2048 && br(l.alternate, l);
            break;
          default:
            zn(a, l);
        }
        e = e.sibling;
      }
  }
  var Gl = 8192;
  function Ll(t, e, a) {
    if (t.subtreeFlags & Gl)
      for (t = t.child; t !== null; )
        Em(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function Em(t, e, a) {
    switch (t.tag) {
      case 26:
        Ll(
          t,
          e,
          a
        ), t.flags & Gl && (t.memoizedState !== null ? fg(
          a,
          ca,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Rh(a, t)));
        break;
      case 5:
        Ll(
          t,
          e,
          a
        ), t.flags & Gl && (t = t.stateNode, (e & 335544128) === e && Rh(a, t));
        break;
      case 3:
      case 4:
        var l = ca;
        ca = Hn(t.stateNode.containerInfo), Ll(
          t,
          e,
          a
        ), ca = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = Gl, Gl = 16777216, Ll(
          t,
          e,
          a
        ), Gl = l) : Ll(
          t,
          e,
          a
        ));
        break;
      case 30:
        if ((t.flags & Gl) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto")) {
          var i = t.stateNode;
          i.paired = null, qe === null && (qe = /* @__PURE__ */ new Map()), qe.set(l, i);
        }
        Ll(
          t,
          e,
          a
        );
        break;
      default:
        Ll(
          t,
          e,
          a
        );
    }
  }
  function Nm(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function _n(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          oe = l, Am(
            l,
            t
          );
        }
      Nm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Om(t), t = t.sibling;
  }
  function Om(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        _n(t), t.flags & 2048 && il(9, t, t.return);
        break;
      case 3:
        _n(t);
        break;
      case 12:
        _n(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, ec(t)) : _n(t);
        break;
      default:
        _n(t);
    }
  }
  function ec(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          oe = l, Am(
            l,
            t
          );
        }
      Nm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          il(8, e, e.return), ec(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, ec(e));
          break;
        default:
          ec(e);
      }
      t = t.sibling;
    }
  }
  function Am(t, e) {
    for (; oe !== null; ) {
      var a = oe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          il(8, a, e);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          mn(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, oe = l;
      else
        t: for (a = t; oe !== null; ) {
          l = oe;
          var i = l.sibling, n = l.return;
          if (vm(l), l === a) {
            oe = null;
            break t;
          }
          if (i !== null) {
            i.return = n, oe = i;
            break t;
          }
          oe = n;
        }
    }
  }
  var u0 = {
    getCacheForType: function(t) {
      var e = de(Wt), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return de(Wt).controller.signal;
    }
  }, c0 = typeof WeakMap == "function" ? WeakMap : Map, Nt = 0, Bt = null, ht = null, vt = 0, _t = 0, Ye = null, ul = !1, Ci = !1, vr = !1, qa = 0, Zt = 0, cl = 0, ql = 0, ac = 0, Ve = 0, Ei = 0, Rn = null, _e = null, gr = !1, lc = 0, jm = 0, ic = 1 / 0, nc = null, sl = null, Qt = 0, ra = null, Yl = null, Ca = 0, pr = 0, yr = null, zm = null, Ni = null, Oi = null, Ai = null, Mn = 0, uc = null;
  function ke() {
    return (Nt & 2) !== 0 && vt !== 0 ? vt & -vt : K.T !== null ? zr() : Ro();
  }
  function _m() {
    if (Ve === 0)
      if ((vt & 536870912) === 0 || ft) {
        var t = tu;
        tu <<= 1, (tu & 3932160) === 0 && (tu = 262144), Ve = t;
      } else Ve = 536870912;
    return t = me.current, t !== null && (t.flags |= 32), Ve;
  }
  function ji(t, e) {
    if (e != null) {
      var a = t.stateNode, l = a.ref;
      l === null && (l = a.ref = oh(
        _a(t.memoizedProps, a)
      )), Oi === null && (Oi = []), Oi.push(e.bind(null, l));
    }
  }
  function Re(t, e, a) {
    (t === Bt && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null) && (zi(t, 0), rl(
      t,
      vt,
      Ve,
      !1
    )), Wi(t, a), ((Nt & 2) === 0 || t !== Bt) && (t === Bt && ((Nt & 2) === 0 && (ql |= a), Zt === 4 && rl(
      t,
      vt,
      Ve,
      !1
    )), Ea(t));
  }
  function Rm(t, e, a) {
    if ((Nt & 6) !== 0) throw Error(r(327));
    var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ii(t, e), i = l ? o0(t, e) : Sr(t, e, !0), n = l;
    do {
      if (i === 0) {
        Ci && !l && rl(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, n && !s0(a)) {
          i = Sr(t, e, !1), n = !1;
          continue;
        }
        if (i === 2) {
          if (n = e, t.errorRecoveryDisabledLanes & n)
            var u = 0;
          else
            u = t.pendingLanes & -536870913, u = u !== 0 ? u : u & 536870912 ? 536870912 : 0;
          if (u !== 0) {
            e = u;
            t: {
              var s = t;
              i = Rn;
              var m = s.current.memoizedState.isDehydrated;
              if (m && (zi(s, u).flags |= 256), u = Sr(
                s,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (vr && !m) {
                  s.errorRecoveryDisabledLanes |= n, ql |= n, i = 4;
                  break t;
                }
                n = _e, _e = i, n !== null && (_e === null ? _e = n : _e.push.apply(
                  _e,
                  n
                ));
              }
              i = u;
            }
            if (n = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          zi(t, 0), rl(t, e, 0, !0);
          break;
        }
        t: {
          switch (l = t, n = i, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              rl(
                l,
                e,
                Ve,
                !ul
              );
              break t;
            case 2:
              _e = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (i = lc + 300 - xe(), 10 < i)) {
            if (rl(
              l,
              e,
              Ve,
              !ul
            ), au(l, 0, !0) !== 0) break t;
            Ca = e, l.timeoutHandle = qr(
              Mm.bind(
                null,
                l,
                a,
                _e,
                nc,
                gr,
                e,
                Ve,
                ql,
                Ei,
                ul,
                n,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break t;
          }
          Mm(
            l,
            a,
            _e,
            nc,
            gr,
            e,
            Ve,
            ql,
            Ei,
            ul,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ea(t);
  }
  function Mm(t, e, a, l, i, n, u, s, m, S, A, _, y, C) {
    t.timeoutHandle = -1;
    var L = e.subtreeFlags, X = (n & 335544064) === n;
    if (_ = null, (X || L & 8192 || (L & 16785408) === 16785408) && (_ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ha
    }, qe = null, Em(
      e,
      n,
      _
    ), X && (L = _, X = t.containerInfo, X = (X.nodeType === 9 ? X : X.ownerDocument).__reactViewTransition, X != null && (L.count++, L.waitingForViewTransition = !0, L = qn.bind(L), X.finished.then(L, L))), L = (n & 62914560) === n ? lc - xe() : (n & 4194048) === n ? jm - xe() : 0, L = dg(
      _,
      L
    ), L !== null)) {
      Ca = n, t.cancelPendingCommit = L(
        qm.bind(
          null,
          t,
          e,
          n,
          a,
          l,
          i,
          u,
          s,
          m,
          S,
          A,
          _,
          null,
          y,
          C
        )
      ), rl(t, n, u, !S);
      return;
    }
    qm(
      t,
      e,
      n,
      a,
      l,
      i,
      u,
      s,
      m,
      S,
      A,
      _
    );
  }
  function s0(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var i = a[l], n = i.getSnapshot;
          i = i.value;
          try {
            if (!Ge(n(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = e.child, e.subtreeFlags & 16384 && a !== null)
        a.return = e, e = a;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function rl(t, e, a, l) {
    e = Oo(t, e), e &= ~ac, e &= ~ql, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var i = e; 0 < i; ) {
      var n = 31 - Be(i), u = 1 << n;
      l[n] = -1, i &= ~u;
    }
    a !== 0 && jo(t, a, e);
  }
  function cc() {
    return (Nt & 6) === 0 ? (wn(0), !1) : !0;
  }
  function xr() {
    if (ht !== null) {
      if (_t === 0)
        var t = ht.return;
      else
        t = ht, Da = jl = null, js(t), bi = null, vn = 0, t = ht;
      for (; t !== null; )
        em(t.alternate, t), t = t.return;
      ht = null;
    }
  }
  function zi(t, e) {
    var a = t.timeoutHandle;
    return a !== -1 && (t.timeoutHandle = -1, M0(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Ca = 0, xr(), Bt = t, ht = a = Ma(t.current, null), vt = e, _t = 0, Ye = null, ul = !1, Ci = Ii(t, e), vr = !1, Ei = Ve = ac = ql = cl = Zt = 0, _e = Rn = null, gr = !1, qa = Oo(t, e), bu(), a;
  }
  function wm(t, e) {
    rt = null, K.H = qu, e === hi || e === Ou ? (e = qf(), _t = 3) : e === bs ? (e = qf(), _t = 4) : _t = e === ks ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ye = e, ht === null && (Zt = 1, Yu(
      t,
      Fe(e, t.current)
    ));
  }
  function Dm() {
    var t = me.current;
    return t === null ? !0 : (vt & 4194048) === vt ? pe === null : (vt & 62914560) === vt || (vt & 536870912) !== 0 ? t === pe : !1;
  }
  function Um() {
    var t = K.H;
    return K.H = qu, t === null ? qu : t;
  }
  function Bm() {
    var t = K.A;
    return K.A = u0, t;
  }
  function sc() {
    Zt = 4, ul || (vt & 4194048) !== vt && me.current !== null || (Ci = !0), (cl & 134217727) === 0 && (ql & 134217727) === 0 || Bt === null || rl(
      Bt,
      vt,
      Ve,
      !1
    );
  }
  function Sr(t, e, a) {
    var l = Nt;
    Nt |= 2;
    var i = Um(), n = Bm();
    (Bt !== t || vt !== e) && (nc = null, zi(t, e)), e = !1;
    var u = Zt;
    t: do
      try {
        if (_t !== 0 && ht !== null) {
          var s = ht, m = Ye;
          switch (_t) {
            case 8:
              xr(), u = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              me.current === null && (e = !0);
              var S = _t;
              if (_t = 0, Ye = null, _i(t, s, m, S), a && Ci) {
                u = 0;
                break t;
              }
              break;
            default:
              S = _t, _t = 0, Ye = null, _i(t, s, m, S);
          }
        }
        r0(), u = Zt;
        break;
      } catch (A) {
        wm(t, A);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Da = jl = null, Nt = l, K.H = i, K.A = n, ht === null && (Bt = null, vt = 0, bu()), u;
  }
  function r0() {
    for (; ht !== null; ) Hm(ht);
  }
  function o0(t, e) {
    var a = Nt;
    Nt |= 2;
    var l = Um(), i = Bm();
    Bt !== t || vt !== e ? (nc = null, ic = xe() + 500, zi(t, e)) : Ci = Ii(
      t,
      e
    );
    t: do
      try {
        if (_t !== 0 && ht !== null) {
          e = ht;
          var n = Ye;
          e: switch (_t) {
            case 1:
              _t = 0, Ye = null, _i(t, e, n, 1);
              break;
            case 2:
            case 9:
              if (Gf(n)) {
                _t = 0, Ye = null, Gm(e);
                break;
              }
              e = function() {
                _t !== 2 && _t !== 9 || Bt !== t || (_t = 7), Ea(t);
              }, n.then(e, e);
              break t;
            case 3:
              _t = 7;
              break t;
            case 4:
              _t = 5;
              break t;
            case 7:
              Gf(n) ? (_t = 0, Ye = null, Gm(e)) : (_t = 0, Ye = null, _i(t, e, n, 7));
              break;
            case 5:
              var u = null;
              switch (ht.tag) {
                case 26:
                  u = ht.memoizedState;
                case 5:
                case 27:
                  var s = ht;
                  if (u ? zh(u) : s.stateNode.complete) {
                    _t = 0, Ye = null;
                    var m = s.sibling;
                    if (m !== null) ht = m;
                    else {
                      var S = s.return;
                      S !== null ? (ht = S, rc(S)) : ht = null;
                    }
                    break e;
                  }
              }
              _t = 0, Ye = null, _i(t, e, n, 5);
              break;
            case 6:
              _t = 0, Ye = null, _i(t, e, n, 6);
              break;
            case 8:
              xr(), Zt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        f0();
        break;
      } catch (A) {
        wm(t, A);
      }
    while (!0);
    return Da = jl = null, K.H = l, K.A = i, Nt = a, ht !== null ? 0 : (Bt = null, vt = 0, bu(), Zt);
  }
  function f0() {
    for (; ht !== null && !ia(); )
      Hm(ht);
  }
  function Hm(t) {
    var e = Pd(t.alternate, t, qa);
    t.memoizedProps = t.pendingProps, e === null ? rc(t) : ht = e;
  }
  function Gm(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Zd(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          vt
        );
        break;
      case 11:
        e = Zd(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          vt
        );
        break;
      case 5:
        js(e);
        var l = e;
        l === se && (ft ? (Su(l), l.tag === 5 && l.stateNode != null && (Ht = l.stateNode)) : (Su(l), ft = !0));
      default:
        em(a, e), e = ht = Af(e, qa), e = Pd(a, e, qa);
    }
    t.memoizedProps = t.pendingProps, e === null ? rc(t) : ht = e;
  }
  function _i(t, e, a, l) {
    Da = jl = null, js(e), bi = null, vn = 0;
    var i = e.return;
    try {
      if (Wv(
        t,
        i,
        e,
        a,
        vt
      )) {
        Zt = 1, Yu(
          t,
          Fe(a, t.current)
        ), ht = null;
        return;
      }
    } catch (n) {
      if (i !== null) throw ht = i, n;
      Zt = 1, Yu(
        t,
        Fe(a, t.current)
      ), ht = null;
      return;
    }
    e.flags & 32768 ? (ft || l === 1 ? t = !0 : Ci || (vt & 536870912) !== 0 ? t = !1 : (ul = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = me.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Lm(e, t)) : rc(e);
  }
  function rc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Lm(
          e,
          ul
        );
        return;
      }
      t = e.return;
      var a = a0(
        e.alternate,
        e,
        qa
      );
      if (a !== null) {
        ht = a;
        return;
      }
      if (e = e.sibling, e !== null) {
        ht = e;
        return;
      }
      ht = e = t;
    } while (e !== null);
    Zt === 0 && (Zt = 5);
  }
  function Lm(t, e) {
    do {
      var a = l0(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, ht = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        ht = t;
        return;
      }
      ht = t = a;
    } while (t !== null);
    Zt = 6, ht = null;
  }
  function qm(t, e, a, l, i, n, u, s, m, S, A, _) {
    t.cancelPendingCommit = null;
    do
      oc();
    while (Qt !== 0);
    if ((Nt & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Bt && (ht = Bt = null, vt = 0), Yl = e, ra = t, Ca = a, yr = i, zm = l, d0(
        t,
        e,
        a,
        u,
        s,
        m,
        _
      );
    }
  }
  function d0(t, e, a, l, i, n, u) {
    var s = e.lanes | e.childLanes;
    if (pr = s, s |= as, Gb(
      t,
      a,
      s,
      l,
      i,
      n
    ), Oi = null, (a & 335544064) === a ? (Ai = qv(t), l = 10262) : (Ai = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, p0(lt, function() {
      return Nr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), $u = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = K.T, K.T = null, i = at.p, at.p = 2, n = Nt, Nt |= 4;
      try {
        i0(t, e, a);
      } finally {
        Nt = n, at.p = i, K.T = l;
      }
    }
    Qt = 1, $u ? Ni = G0(
      u,
      t.containerInfo,
      Ai,
      Tr,
      Cr,
      h0,
      Er,
      Nr,
      m0
    ) : (Tr(), Cr(), Er());
  }
  function m0(t) {
    if (Qt !== 0) {
      var e = ra.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function h0() {
    Qt === 3 && (Qt = 0, Tm(Yl, ra), Qt = 4);
  }
  function Tr() {
    if (Qt === 1) {
      Qt = 0;
      var t = ra, e = Yl, a = Ca, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = K.T, K.T = null;
        var i = at.p;
        at.p = 2;
        var n = Nt;
        Nt |= 4;
        try {
          jn = Wu = !1, xm(e, t, a), a = Hr;
          var u = gf(t.containerInfo), s = a.focusedElem, m = a.selectionRange;
          if (u !== s && s && s.ownerDocument && vf(
            s.ownerDocument.documentElement,
            s
          )) {
            if (m !== null && Ic(s)) {
              var S = m.start, A = m.end;
              if (A === void 0 && (A = S), "selectionStart" in s)
                s.selectionStart = S, s.selectionEnd = Math.min(
                  A,
                  s.value.length
                );
              else {
                var _ = s.ownerDocument || document, y = _ && _.defaultView || window;
                if (y.getSelection) {
                  var C = y.getSelection(), L = s.textContent.length, X = Math.min(m.start, L), ot = m.end === void 0 ? X : Math.min(m.end, L);
                  !C.extend && X > ot && (u = ot, ot = X, X = u);
                  var x = bf(
                    s,
                    X
                  ), h = bf(
                    s,
                    ot
                  );
                  if (x && h && (C.rangeCount !== 1 || C.anchorNode !== x.node || C.anchorOffset !== x.offset || C.focusNode !== h.node || C.focusOffset !== h.offset)) {
                    var T = _.createRange();
                    T.setStart(x.node, x.offset), C.removeAllRanges(), X > ot ? (C.addRange(T), C.extend(h.node, h.offset)) : (T.setEnd(h.node, h.offset), C.addRange(T));
                  }
                }
              }
            }
            for (_ = [], C = s; C = C.parentNode; )
              C.nodeType === 1 && _.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < _.length; s++) {
              var z = _[s];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          Gi = !!Br, Hr = Br = null;
        } finally {
          Nt = n, at.p = i, K.T = l;
        }
      }
      t.current = e, Qt = 2;
    }
  }
  function Cr() {
    if (Qt === 2) {
      Qt = 0;
      var t = ra, e = Yl, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = K.T, K.T = null;
        var l = at.p;
        at.p = 2;
        var i = Nt;
        Nt |= 4;
        try {
          hm(t, e.alternate, e);
        } finally {
          Nt = i, at.p = l, K.T = a;
        }
      }
      Qt = 3;
    }
  }
  function Er() {
    if (Qt === 4 || Qt === 3) {
      Qt = 0;
      var t = Ni;
      Ni = null, Wn();
      var e = ra, a = Yl, l = Ca, i = zm, n = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & n) !== 0 || (a.flags & n) !== 0 ? Qt = 5 : (Qt = 0, Yl = ra = null, Ym(e, e.pendingLanes)), n = e.pendingLanes, n === 0 && (sl = null), wc(l), a = a.stateNode, Ue && typeof Ue.onCommitFiberRoot == "function")
        try {
          Ue.onCommitFiberRoot(
            Fi,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        a = K.T, n = at.p, at.p = 2, K.T = null;
        try {
          for (var u = e.onRecoverableError, s = 0; s < i.length; s++) {
            var m = i[s];
            u(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          K.T = a, at.p = n;
        }
      }
      if (i = Oi, u = Ai, Ai = null, i !== null && (Oi = null, u === null && (u = []), t !== null))
        for (m = 0; m < i.length; m++)
          a = (0, i[m])(
            u
          ), a !== void 0 && t.finished.finally(a);
      (Ca & 3) !== 0 && oc(), Ea(e), n = e.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? e === uc ? Mn++ : (Mn = 0, uc = e) : (Mn = 0, uc = null), wn(0);
    }
  }
  function Ym(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, mn(e)));
  }
  function oc() {
    return Ni !== null && (Ni.skipTransition(), Ni = null), Tr(), Cr(), Er(), Nr();
  }
  function Nr() {
    if (Qt !== 5) return !1;
    var t = ra, e = pr;
    pr = 0;
    var a = wc(Ca), l = K.T, i = at.p;
    try {
      at.p = 32 > a ? 32 : a, K.T = null, a = yr, yr = null;
      var n = ra, u = Ca;
      if (Qt = 0, Yl = ra = null, Ca = 0, (Nt & 6) !== 0) throw Error(r(331));
      var s = Nt;
      if (Nt |= 4, Om(n.current), Cm(
        n,
        n.current,
        u,
        a
      ), Nt = s, wn(0, !1), Ue && typeof Ue.onPostCommitFiberRoot == "function")
        try {
          Ue.onPostCommitFiberRoot(Fi, n);
        } catch {
        }
      return !0;
    } finally {
      at.p = i, K.T = l, Ym(t, e);
    }
  }
  function Vm(t, e, a) {
    e = Fe(a, e), e = Vs(t.stateNode, e, 2), t = tl(t, e, 2), t !== null && (Wi(t, 2), Ea(t));
  }
  function Rt(t, e, a) {
    if (t.tag === 3)
      Vm(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Vm(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (sl === null || !sl.has(l))) {
            t = Fe(a, t), a = Gd(2), l = tl(e, a, 2), l !== null && (Ld(
              a,
              l,
              e,
              t
            ), Wi(l, 2), Ea(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function Or(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new c0();
      var i = /* @__PURE__ */ new Set();
      l.set(e, i);
    } else
      i = l.get(e), i === void 0 && (i = /* @__PURE__ */ new Set(), l.set(e, i));
    i.has(a) || (vr = !0, i.add(a), t = b0.bind(null, t, e, a), e.then(t, t));
  }
  function b0(t, e, a) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, Bt === t && (vt & a) === a && ((Zt === 4 || Zt === 3 && (vt & 62914560) === vt && 300 > xe() - lc) && (Nt & 2) === 0 ? zi(t, 0) : ac |= a, Ei === vt && (Ei = 0)), Ea(t);
  }
  function km(t, e) {
    e === 0 && (e = Ao()), t = Nl(t, e), t !== null && (Wi(t, e), Ea(t));
  }
  function v0(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), km(t, a);
  }
  function g0(t, e) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, i = t.memoizedState;
        i !== null && (a = i.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    l !== null && l.delete(e), km(t, a);
  }
  function p0(t, e) {
    return Ji(t, e);
  }
  var Ri = null, Mi = null, Ar = !1, fc = !1, jr = !1, ol = 0;
  function Ea(t) {
    t !== Mi && t.next === null && (Mi === null ? Ri = Mi = t : Mi = Mi.next = t), fc = !0, Ar || (Ar = !0, x0());
  }
  function wn(t, e) {
    if (!jr && fc) {
      jr = !0;
      do
        for (var a = !1, l = Ri; l !== null; ) {
          if (t !== 0) {
            var i = l.pendingLanes;
            if (i === 0) var n = 0;
            else {
              var u = l.suspendedLanes, s = l.pingedLanes;
              n = (1 << 31 - Be(42 | t) + 1) - 1, n &= i & ~(u & ~s), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, Km(l, n));
          } else
            n = vt, n = au(
              l,
              l === Bt ? n : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (n & 3) === 0 || Ii(l, n) || (a = !0, Km(l, n));
          l = l.next;
        }
      while (a);
      jr = !1;
    }
  }
  function y0() {
    Qm();
  }
  function Qm() {
    fc = Ar = !1;
    var t = 0;
    ol !== 0 && R0() && (t = ol);
    for (var e = xe(), a = null, l = Ri; l !== null; ) {
      var i = l.next, n = Xm(l, e);
      n === 0 ? (l.next = null, a === null ? Ri = i : a.next = i, i === null && (Mi = a)) : (a = l, (t !== 0 || (n & 3) !== 0) && (fc = !0)), l = i;
    }
    Qt !== 0 && Qt !== 5 || wn(t), ol !== 0 && (ol = 0);
  }
  function Xm(t, e) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, i = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var u = 31 - Be(n), s = 1 << u, m = i[u];
      m === -1 ? ((s & a) === 0 || (s & l) !== 0) && (i[u] = Hb(s, e)) : m <= e && (t.expiredLanes |= s), n &= ~s;
    }
    if (e = Bt, a = vt, a = au(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, a === 0 || t === e && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && $i(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || Ii(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (l !== null && $i(l), wc(a)) {
        case 2:
        case 8:
          a = J;
          break;
        case 32:
          a = lt;
          break;
        case 268435456:
          a = Lt;
          break;
        default:
          a = lt;
      }
      return l = Zm.bind(null, t), a = Ji(a, l), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return l !== null && l !== null && $i(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Zm(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (oc() && t.callbackNode !== a)
      return null;
    var l = vt;
    return l = au(
      t,
      t === Bt ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (Rm(t, l, e), Xm(t, xe()), t.callbackNode != null && t.callbackNode === a ? Zm.bind(null, t) : null);
  }
  function Km(t, e) {
    if (oc()) return null;
    Rm(t, e, !0);
  }
  function x0() {
    w0(function() {
      (Nt & 6) !== 0 ? Ji(
        H,
        y0
      ) : Qm();
    });
  }
  function zr() {
    if (ol === 0) {
      var t = Rl;
      t === 0 && (t = Pn, Pn <<= 1, (Pn & 261888) === 0 && (Pn = 256)), ol = t;
    }
    return ol;
  }
  function Jm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : cu(t);
  }
  function S0(t, e, a, l, i) {
    if (e === "submit" && a && a.stateNode === i) {
      var n = Jm(
        (i[Oe] || null).action
      ), u = l.submitter;
      u && (e = (e = u[Oe] || null) ? Jm(e.formAction) : u.getAttribute("formAction"), e !== null && (n = e, u = null));
      var s = new fu(
        "action",
        "action",
        null,
        l,
        i
      );
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (ol !== 0) {
                  var m = new FormData(i, u);
                  Hs(
                    a,
                    {
                      pending: !0,
                      data: m,
                      method: i.method,
                      action: n
                    },
                    null,
                    m
                  );
                }
              } else
                typeof n == "function" && (s.preventDefault(), m = new FormData(i, u), Hs(
                  a,
                  {
                    pending: !0,
                    data: m,
                    method: i.method,
                    action: n
                  },
                  n,
                  m
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var _r = 0; _r < es.length; _r++) {
    var Rr = es[_r], T0 = Rr.toLowerCase(), C0 = Rr[0].toUpperCase() + Rr.slice(1);
    na(
      T0,
      "on" + C0
    );
  }
  na(xf, "onAnimationEnd"), na(Sf, "onAnimationIteration"), na(Tf, "onAnimationStart"), na("dblclick", "onDoubleClick"), na("focusin", "onFocus"), na("focusout", "onBlur"), na(Mv, "onTransitionRun"), na(wv, "onTransitionStart"), na(Dv, "onTransitionCancel"), na(Cf, "onTransitionEnd"), Pl("onMouseEnter", ["mouseout", "mouseover"]), Pl("onMouseLeave", ["mouseout", "mouseover"]), Pl("onPointerEnter", ["pointerout", "pointerover"]), Pl("onPointerLeave", ["pointerout", "pointerover"]), Tl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Tl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Tl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Tl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Tl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Tl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Dn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), E0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Dn)
  );
  function $m(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a], i = l.event;
      l = l.listeners;
      t: {
        var n = void 0;
        if (e)
          for (var u = l.length - 1; 0 <= u; u--) {
            var s = l[u], m = s.instance, S = s.currentTarget;
            if (s = s.listener, m !== n && i.isPropagationStopped())
              break t;
            n = s, i.currentTarget = S;
            try {
              n(i);
            } catch (A) {
              hu(A);
            }
            i.currentTarget = null, n = m;
          }
        else
          for (u = 0; u < l.length; u++) {
            if (s = l[u], m = s.instance, S = s.currentTarget, s = s.listener, m !== n && i.isPropagationStopped())
              break t;
            n = s, i.currentTarget = S;
            try {
              n(i);
            } catch (A) {
              hu(A);
            }
            i.currentTarget = null, n = m;
          }
      }
    }
  }
  function bt(t, e) {
    var a = e[wo];
    a === void 0 && (a = e[wo] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (Fm(e, t, 2, !1), a.add(l));
  }
  function Mr(t, e, a) {
    var l = 0;
    e && (l |= 4), Fm(
      a,
      t,
      l,
      e
    );
  }
  var dc = "_reactListening" + Math.random().toString(36).slice(2);
  function wr(t) {
    if (!t[dc]) {
      t[dc] = !0, Bo.forEach(function(a) {
        a !== "selectionchange" && (E0.has(a) || Mr(a, !1, t), Mr(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[dc] || (e[dc] = !0, Mr("selectionchange", !1, e));
    }
  }
  function Fm(t, e, a, l) {
    switch (Lh(e)) {
      case 2:
        var i = vg;
        break;
      case 8:
        i = gg;
        break;
      default:
        i = Pr;
    }
    a = i.bind(
      null,
      e,
      a,
      t
    ), i = void 0, !Yc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), l ? i !== void 0 ? t.addEventListener(e, a, {
      capture: !0,
      passive: i
    }) : t.addEventListener(e, a, !0) : i !== void 0 ? t.addEventListener(e, a, {
      passive: i
    }) : t.addEventListener(e, a, !1);
  }
  function Dr(t, e, a, l, i) {
    var n = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var u = l.tag;
        if (u === 3 || u === 4) {
          var s = l.stateNode.containerInfo;
          if (s === i) break;
          if (u === 4)
            for (u = l.return; u !== null; ) {
              var m = u.tag;
              if ((m === 3 || m === 4) && u.stateNode.containerInfo === i)
                return;
              u = u.return;
            }
          for (; s !== null; ) {
            if (u = Sl(s), u === null) return;
            if (m = u.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              l = n = u;
              continue t;
            }
            s = s.parentNode;
          }
        }
        l = l.return;
      }
    $o(function() {
      var S = n, A = Lc(a), _ = [];
      t: {
        var y = Ef.get(t);
        if (y !== void 0) {
          var C = fu, L = t;
          switch (t) {
            case "keypress":
              if (ru(a) === 0) break t;
            case "keydown":
            case "keyup":
              C = sv;
              break;
            case "focusin":
              L = "focus", C = Xc;
              break;
            case "focusout":
              L = "blur", C = Xc;
              break;
            case "beforeblur":
            case "afterblur":
              C = Xc;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = Wo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = Fb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = mv;
              break;
            case xf:
            case Sf:
            case Tf:
              C = Pb;
              break;
            case Cf:
              C = bv;
              break;
            case "scroll":
            case "scrollend":
              C = Jb;
              break;
            case "wheel":
              C = gv;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = ev;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = tf;
              break;
            case "submit":
              C = fv;
              break;
            case "toggle":
            case "beforetoggle":
              C = yv;
          }
          var X = (e & 4) !== 0, ot = !X && (t === "scroll" || t === "scrollend"), x = X ? y !== null ? y + "Capture" : null : y;
          X = [];
          for (var h = S, T; h !== null; ) {
            var z = h;
            if (T = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || T === null || x === null || (z = en(h, x), z != null && X.push(
              Un(h, z, T)
            )), ot) break;
            h = h.return;
          }
          0 < X.length && (y = new C(
            y,
            L,
            null,
            a,
            A
          ), _.push({ event: y, listeners: X }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (C = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", C && a !== Gc && (L = a.relatedTarget || a.fromElement) && (Sl(L) || L[Fl]))
            break t;
          (y || C) && (L = A.window === A ? A : (C = A.ownerDocument) ? C.defaultView || C.parentWindow : window, y ? (C = a.relatedTarget || a.toElement, y = S, C = C ? Sl(C) : null, C !== null && (ot = j(C), X = C.tag, C !== ot || X !== 5 && X !== 27 && X !== 6) && (C = null)) : (y = null, C = S), y !== C && (X = Wo, z = "onMouseLeave", x = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (X = tf, z = "onPointerLeave", x = "onPointerEnter", h = "pointer"), ot = y == null ? L : tn(y), T = C == null ? L : tn(C), L = new X(
            z,
            h + "leave",
            y,
            a,
            A
          ), L.target = ot, L.relatedTarget = T, z = null, Sl(A) === S && (X = new X(
            x,
            h + "enter",
            C,
            a,
            A
          ), X.target = T, X.relatedTarget = ot, z = X), ot = z, X = y && C ? q(
            y,
            C,
            N0
          ) : null, y !== null && Im(
            _,
            L,
            y,
            X,
            !1
          ), C !== null && ot !== null && Im(
            _,
            ot,
            C,
            X,
            !0
          )));
        }
        t: {
          if (y = S ? tn(S) : window, C = y.nodeName && y.nodeName.toLowerCase(), C === "select" || C === "input" && y.type === "file")
            var Q = rf;
          else if (cf(y))
            if (of)
              Q = zv;
            else {
              Q = Av;
              var gt = Ov;
            }
          else
            C = y.nodeName, !C || C.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? S && Hc(S.elementType) && (Q = rf) : Q = jv;
          if (Q && (Q = Q(t, S))) {
            sf(
              _,
              Q,
              a,
              A
            );
            break t;
          }
          gt && gt(t, y, S);
        }
        switch (gt = S ? tn(S) : window, t) {
          case "focusin":
            (cf(gt) || gt.contentEditable === "true") && (ni = gt, Wc = S, on = null);
            break;
          case "focusout":
            on = Wc = ni = null;
            break;
          case "mousedown":
            Pc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Pc = !1, pf(_, a, A);
            break;
          case "selectionchange":
            if (Rv) break;
          case "keydown":
          case "keyup":
            pf(_, a, A);
        }
        var W;
        if (Kc)
          t: {
            switch (t) {
              case "compositionstart":
                var it = "onCompositionStart";
                break t;
              case "compositionend":
                it = "onCompositionEnd";
                break t;
              case "compositionupdate":
                it = "onCompositionUpdate";
                break t;
            }
            it = void 0;
          }
        else
          ii ? nf(t, a) && (it = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (it = "onCompositionStart");
        it && (ef && a.locale !== "ko" && (ii || it !== "onCompositionStart" ? it === "onCompositionEnd" && ii && (W = Fo()) : (Xa = A, Vc = "value" in Xa ? Xa.value : Xa.textContent, ii = !0)), gt = mc(S, it), 0 < gt.length && (it = new Po(
          it,
          t,
          null,
          a,
          A
        ), _.push({ event: it, listeners: gt }), W ? it.data = W : (W = uf(a), W !== null && (it.data = W)))), (W = Sv ? Tv(t, a) : Cv(t, a)) && (it = mc(S, "onBeforeInput"), 0 < it.length && (gt = new Po(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          A
        ), _.push({
          event: gt,
          listeners: it
        }), gt.data = W)), S0(
          _,
          t,
          S,
          a,
          A
        );
      }
      $m(_, e);
    });
  }
  function Un(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function mc(t, e) {
    for (var a = e + "Capture", l = []; t !== null; ) {
      var i = t, n = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || n === null || (i = en(t, a), i != null && l.unshift(
        Un(t, i, n)
      ), i = en(t, e), i != null && l.push(
        Un(t, i, n)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function N0(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Im(t, e, a, l, i) {
    for (var n = e._reactName, u = []; a !== null && a !== l; ) {
      var s = a, m = s.alternate, S = s.stateNode;
      if (s = s.tag, m !== null && m === l) break;
      s !== 5 && s !== 26 && s !== 27 || S === null || (m = S, i ? (S = en(a, n), S != null && u.unshift(
        Un(a, S, m)
      )) : i || (S = en(a, n), S != null && u.push(
        Un(a, S, m)
      ))), a = a.return;
    }
    u.length !== 0 && t.push({ event: e, listeners: u });
  }
  var O0 = /\r\n?/g, A0 = /\u0000|\uFFFD/g;
  function Wm(t) {
    return (typeof t == "string" ? t : "" + t).replace(O0, `
`).replace(A0, "");
  }
  function Pm(t, e) {
    return e = Wm(e), Wm(t) === e;
  }
  function Mt(t, e, a, l, i, n) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || ei(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && ei(t, "" + l);
        else return;
        break;
      case "className":
        uu(t, "class", l);
        break;
      case "tabIndex":
        uu(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        uu(t, a, l);
        break;
      case "style":
        Ko(t, l, n);
        return;
      case "data":
        if (e !== "object") {
          uu(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = cu(l), t.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (e !== "input" && Mt(t, e, "name", i.name, i, null), Mt(
            t,
            e,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Mt(
            t,
            e,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Mt(
            t,
            e,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Mt(t, e, "encType", i.encType, i, null), Mt(t, e, "method", i.method, i, null), Mt(t, e, "target", i.target, i, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = cu(l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = ha);
        return;
      case "onScroll":
        l != null && bt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && bt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== a && (t.innerHTML = a);
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        a = cu(l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(a) : t.setAttribute(a, l);
        break;
      case "popover":
        bt("beforetoggle", t), bt("toggle", t), nu(t, "popover", l);
        break;
      case "xlinkActuate":
        ja(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        ja(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        ja(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        ja(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        ja(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        ja(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        ja(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        ja(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        ja(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        nu(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Zb.get(a) || a, nu(t, a, l);
        else return;
    }
    Ct = !0;
  }
  function Ur(t, e, a, l, i, n) {
    switch (a) {
      case "style":
        Ko(t, l, n);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(r(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(r(60));
            (n != null ? n.__html : void 0) !== a && (t.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") ei(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          ei(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && bt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && bt("scrollend", t);
        return;
      case "onClick":
        l != null && (t.onclick = ha);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ho.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), n = a.slice(2, i ? a.length - 7 : void 0), e = t[Oe] || null, e = e != null ? e[a] : null, typeof e == "function" && t.removeEventListener(n, e, i), typeof l == "function")) {
              typeof e != "function" && e !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(n, l, i);
              break t;
            }
            Ct = !0, a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : nu(t, a, l);
          }
        return;
    }
    Ct = !0;
  }
  function ve(t, e, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        bt("error", t), bt("load", t);
        var l = !1, i = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var u = a[n];
            if (u != null)
              switch (n) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, e));
                default:
                  Mt(t, e, n, u, a, null);
              }
          }
        i && Mt(t, e, "srcSet", a.srcSet, a, null), l && Mt(t, e, "src", a.src, a, null);
        return;
      case "input":
        bt("invalid", t);
        var s = n = u = i = null, m = null, S = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var A = a[l];
            if (A != null)
              switch (l) {
                case "name":
                  i = A;
                  break;
                case "type":
                  u = A;
                  break;
                case "checked":
                  m = A;
                  break;
                case "defaultChecked":
                  S = A;
                  break;
                case "value":
                  n = A;
                  break;
                case "defaultValue":
                  s = A;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (A != null)
                    throw Error(r(137, e));
                  break;
                default:
                  Mt(t, e, l, A, a, null);
              }
          }
        ko(
          t,
          n,
          s,
          m,
          S,
          u,
          i,
          !1
        );
        return;
      case "select":
        bt("invalid", t), l = u = n = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (s = a[i], s != null))
            switch (i) {
              case "value":
                n = s;
                break;
              case "defaultValue":
                u = s;
                break;
              case "multiple":
                l = s;
              default:
                Mt(t, e, i, s, a, null);
            }
        e = n, a = u, t.multiple = !!l, e != null ? ti(t, !!l, e, !1) : a != null && ti(t, !!l, a, !0);
        return;
      case "textarea":
        bt("invalid", t), n = i = l = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (s = a[u], s != null))
            switch (u) {
              case "value":
                l = s;
                break;
              case "defaultValue":
                i = s;
                break;
              case "children":
                n = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                Mt(t, e, u, s, a, null);
            }
        Xo(t, l, i, n);
        return;
      case "option":
        for (m in a)
          if (a.hasOwnProperty(m) && (l = a[m], l != null))
            switch (m) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Mt(t, e, m, l, a, null);
            }
        return;
      case "dialog":
        bt("beforetoggle", t), bt("toggle", t), bt("cancel", t), bt("close", t);
        break;
      case "iframe":
      case "object":
        bt("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Dn.length; l++)
          bt(Dn[l], t);
        break;
      case "image":
        bt("error", t), bt("load", t);
        break;
      case "details":
        bt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        bt("error", t), bt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (S in a)
          if (a.hasOwnProperty(S) && (l = a[S], l != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Mt(t, e, S, l, a, null);
            }
        return;
      default:
        if (Hc(e)) {
          for (A in a)
            a.hasOwnProperty(A) && (l = a[A], l !== void 0 && Ur(
              t,
              e,
              A,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (s in a)
      a.hasOwnProperty(s) && (l = a[s], l != null && Mt(t, e, s, l, a, null));
  }
  var j0 = {};
  function z0(t, e, a, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null, n = null, u = null, s = null, m = null, S = null, A = null;
        for (C in a) {
          var _ = a[C];
          if (a.hasOwnProperty(C) && _ != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = _;
              default:
                l.hasOwnProperty(C) || Mt(t, e, C, null, l, _);
            }
        }
        for (var y in l) {
          var C = l[y];
          if (_ = a[y], l.hasOwnProperty(y) && (C != null || _ != null))
            switch (y) {
              case "type":
                C !== _ && (Ct = !0), n = C;
                break;
              case "name":
                C !== _ && (Ct = !0), i = C;
                break;
              case "checked":
                C !== _ && (Ct = !0), S = C;
                break;
              case "defaultChecked":
                C !== _ && (Ct = !0), A = C;
                break;
              case "value":
                C !== _ && (Ct = !0), u = C;
                break;
              case "defaultValue":
                C !== _ && (Ct = !0), s = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(r(137, e));
                break;
              default:
                C !== _ && Mt(
                  t,
                  e,
                  y,
                  C,
                  l,
                  _
                );
            }
        }
        Uc(
          t,
          u,
          s,
          m,
          S,
          A,
          n,
          i
        );
        return;
      case "select":
        C = u = s = y = null;
        for (n in a)
          if (m = a[n], a.hasOwnProperty(n) && m != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                C = m;
              default:
                l.hasOwnProperty(n) || Mt(
                  t,
                  e,
                  n,
                  null,
                  l,
                  m
                );
            }
        for (i in l)
          if (n = l[i], m = a[i], l.hasOwnProperty(i) && (n != null || m != null))
            switch (i) {
              case "value":
                n !== m && (Ct = !0), y = n;
                break;
              case "defaultValue":
                n !== m && (Ct = !0), s = n;
                break;
              case "multiple":
                n !== m && (Ct = !0), u = n;
              default:
                n !== m && Mt(
                  t,
                  e,
                  i,
                  n,
                  l,
                  m
                );
            }
        e = s, a = u, l = C, y != null ? ti(t, !!a, y, !1) : !!l != !!a && (e != null ? ti(t, !!a, e, !0) : ti(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        C = y = null;
        for (s in a)
          if (i = a[s], a.hasOwnProperty(s) && i != null && !l.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Mt(t, e, s, null, l, i);
            }
        for (u in l)
          if (i = l[u], n = a[u], l.hasOwnProperty(u) && (i != null || n != null))
            switch (u) {
              case "value":
                i !== n && (Ct = !0), y = i;
                break;
              case "defaultValue":
                i !== n && (Ct = !0), C = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(r(91));
                break;
              default:
                i !== n && Mt(t, e, u, i, l, n);
            }
        Qo(t, y, C);
        return;
      case "option":
        for (var L in a)
          if (y = a[L], a.hasOwnProperty(L) && y != null && !l.hasOwnProperty(L))
            switch (L) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Mt(
                  t,
                  e,
                  L,
                  null,
                  l,
                  y
                );
            }
        for (m in l)
          if (y = l[m], C = a[m], l.hasOwnProperty(m) && y !== C && (y != null || C != null))
            switch (m) {
              case "selected":
                y !== C && (Ct = !0), t.selected = y && typeof y != "function" && typeof y != "symbol";
                break;
              default:
                Mt(
                  t,
                  e,
                  m,
                  y,
                  l,
                  C
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var X in a)
          y = a[X], a.hasOwnProperty(X) && y != null && !l.hasOwnProperty(X) && Mt(t, e, X, null, l, y);
        for (S in l)
          if (y = l[S], C = a[S], l.hasOwnProperty(S) && y !== C && (y != null || C != null))
            switch (S) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(r(137, e));
                break;
              default:
                Mt(
                  t,
                  e,
                  S,
                  y,
                  l,
                  C
                );
            }
        return;
      default:
        if (Hc(e)) {
          for (var ot in a)
            y = a[ot], a.hasOwnProperty(ot) && y !== void 0 && !l.hasOwnProperty(ot) && Ur(
              t,
              e,
              ot,
              void 0,
              l,
              y
            );
          for (A in l)
            y = l[A], C = a[A], !l.hasOwnProperty(A) || y === C || y === void 0 && C === void 0 || Ur(
              t,
              e,
              A,
              y,
              l,
              C
            );
          return;
        }
    }
    for (var x in a)
      y = a[x], a.hasOwnProperty(x) && y != null && !l.hasOwnProperty(x) && Mt(t, e, x, null, l, y);
    for (_ in l)
      y = l[_], C = a[_], !l.hasOwnProperty(_) || y === C || y == null && C == null || Mt(t, e, _, y, l, C);
  }
  function th(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function _0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var i = a[l], n = i.transferSize, u = i.initiatorType, s = i.duration;
        if (n && s && th(u)) {
          for (u = 0, s = i.responseEnd, l += 1; l < a.length; l++) {
            var m = a[l], S = m.startTime;
            if (S > s) break;
            var A = m.transferSize, _ = m.initiatorType;
            A && th(_) && (m = m.responseEnd, u += A * (m < s ? 1 : (s - S) / (m - S)));
          }
          if (--l, e += 8 * (n + u) / (i.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Br = null, Hr = null;
  function Bn(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function eh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ah(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function lh(t, e, a, l) {
    return a = Bn(
      a
    ).createElement(t), a[fe] = l, a[Oe] = e, ve(a, t, e), ce(a), a;
  }
  function Gr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Lr = null;
  function R0() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Lr ? !1 : (Lr = t, !0) : (Lr = null, !1);
  }
  var qr = typeof setTimeout == "function" ? setTimeout : void 0, M0 = typeof clearTimeout == "function" ? clearTimeout : void 0, ih = typeof Promise == "function" ? Promise : void 0, nh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : qr, w0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ih < "u" ? function(t) {
    return ih.resolve(null).then(t).catch(D0);
  } : qr;
  function D0(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function fl(t) {
    return t === "head";
  }
  function uh(t, e) {
    var a = e, l = 0;
    do {
      var i = a.nextSibling;
      if (t.removeChild(a), i && i.nodeType === 8)
        if (a = i.data, a === "/$" || a === "/&") {
          if (l === 0) {
            t.removeChild(i), Li(e);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          Jr(
            t.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = t.ownerDocument.head, Jr(a);
          for (var n = a.firstChild; n; ) {
            var u = n.nextSibling, s = n.nodeName;
            n[Pi] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && n.rel.toLowerCase() === "stylesheet" || a.removeChild(n), n = u;
          }
        } else
          a === "body" && Jr(t.ownerDocument.body);
      a = i;
    } while (a);
    Li(e);
  }
  function ch(t, e) {
    var a = t;
    t = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (t === 0) break;
          t--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
      a = l;
    } while (a);
  }
  function sh(t, e, a) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, a != null && (t.style.viewTransitionClass = a), a = getComputedStyle(t), a.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var l = 1;
      else
        for (var i = l = 0; i < e.length; i++) {
          var n = e[i];
          0 < n.width && 0 < n.height && l++;
        }
      l === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + a.paddingTop, t.marginBottom = "-" + a.paddingBottom);
    }
  }
  function rh(t, e) {
    t = t.style, e = e.style;
    var a = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (a = e.display, t.display = a == null || typeof a == "boolean" ? "" : a, a = e.margin, a != null ? t.margin = a : (a = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = a == null || typeof a == "boolean" ? "" : a, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function U0(t, e, a) {
    return a = a.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth
    };
  }
  function Yr(t) {
    var e = t.getBoundingClientRect(), a = getComputedStyle(t);
    return U0(e, a, t);
  }
  function B0(t) {
    return t.documentElement.clientHeight;
  }
  function H0(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function G0(t, e, a, l, i, n, u, s, m) {
    var S = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var A = S.startViewTransition({
        update: function() {
          var y = S.defaultView, C = y.navigation && y.navigation.transition, L = S.fonts.status;
          l();
          var X = [];
          if (L === "loaded" && (B0(S), S.fonts.status === "loading" && X.push(S.fonts.ready)), L = X.length, t !== null)
            for (var ot = t.suspenseyImages, x = 0, h = 0; h < ot.length; h++) {
              var T = ot[h];
              if (!T.complete) {
                var z = T.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < y.innerHeight && z.left < y.innerWidth) {
                  if (x += _h(T), x > vc) {
                    X.length = L;
                    break;
                  }
                  T = new Promise(
                    H0.bind(T)
                  ), X.push(T);
                }
              }
            }
          if (0 < X.length)
            return y = Promise.race([
              Promise.all(X),
              new Promise(function(Q) {
                return setTimeout(Q, 500);
              })
            ]).then(i, i), (C ? Promise.allSettled([C.finished, y]) : y).then(n, n);
          if (i(), C)
            return C.finished.then(
              n,
              n
            );
          n();
        },
        types: a
      });
      S.__reactViewTransition = A;
      var _ = [];
      return A.ready.then(
        function() {
          for (var y = S.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < y.length; C++) {
            var L = y[C], X = L.effect, ot = X.pseudoElement;
            if (ot != null && ot.startsWith("::view-transition")) {
              _.push(L), L = X.getKeyframes();
              for (var x = ot = void 0, h = !0, T = 0; T < L.length; T++) {
                var z = L[T], Q = z.width;
                if (ot === void 0) ot = Q;
                else if (ot !== Q) {
                  h = !1;
                  break;
                }
                if (Q = z.height, x === void 0) x = Q;
                else if (x !== Q) {
                  h = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              h && ot !== void 0 && x !== void 0 && (X.setKeyframes(L), h = getComputedStyle(
                X.target,
                X.pseudoElement
              ), h.width !== ot || h.height !== x) && (h = L[0], h.width = ot, h.height = x, h = L[L.length - 1], h.width = ot, h.height = x, X.setKeyframes(L));
            }
          }
          u();
        },
        function(y) {
          S.__reactViewTransition === A && (S.__reactViewTransition = null);
          try {
            if (typeof y == "object" && y !== null)
              switch (y.name) {
                case "InvalidStateError":
                  (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null);
              }
            y !== null && m(y);
          } finally {
            l(), i(), u();
          }
        }
      ), A.finished.finally(function() {
        for (var y = 0; y < _.length; y++)
          _[y].cancel();
        S.__reactViewTransition === A && (S.__reactViewTransition = null), s();
      }), A;
    } catch {
      return l(), i(), u(), null;
    }
  }
  function Vl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Vl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : Z({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Vl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, a = t.getAnimations({ subtree: !0 }), l = [], i = 0; i < a.length; i++) {
      var n = a[i].effect;
      n !== null && n.target === t && n.pseudoElement === e && l.push(a[i]);
    }
    return l;
  }, Vl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function oh(t) {
    return {
      name: t,
      group: new Vl("group", t),
      imagePair: new Vl("image-pair", t),
      old: new Vl("old", t),
      new: new Vl("new", t)
    };
  }
  function Qe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Qe.prototype.addEventListener = function(t, e, a) {
    var l = null, i = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (dh(n, t, e, a) === -1) {
        var u = this, s = e;
        a != null && typeof a != "boolean" && a.once === !0 && (s = function(m) {
          u.removeEventListener(
            t,
            e,
            a
          ), typeof e == "function" ? e.call(this, m) : e.handleEvent(m);
        }), l !== null && (i = u.removeEventListener.bind(
          u,
          t,
          e,
          a
        ), l.addEventListener("abort", i, { once: !0 }), i = l.removeEventListener.bind(l, "abort", i)), l = wi(a), n.push({
          type: t,
          listener: e,
          optionsOrUseCapture: a,
          attachedListener: s,
          cleanup: i
        }), p(
          this._fragmentFiber.child,
          !1,
          L0,
          t,
          s,
          l
        );
      }
      this._eventListeners = n;
    }
  };
  function L0(t, e, a, l) {
    return F(t).addEventListener(
      e,
      a,
      l
    ), !1;
  }
  Qe.prototype.removeEventListener = function(t, e, a) {
    var l = this._eventListeners;
    if (l !== null && (e = dh(
      l,
      t,
      e,
      a
    ), e !== -1)) {
      var i = l[e];
      a = i.attachedListener;
      var n = i.cleanup;
      i = wi(i.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        q0,
        t,
        a,
        i
      ), l.splice(e, 1), n !== null && n();
    }
  };
  function q0(t, e, a, l) {
    return F(t).removeEventListener(
      e,
      a,
      l
    ), !1;
  }
  function wi(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function fh(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function dh(t, e, a, l) {
    if (t.length === 0) return -1;
    l = fh(l);
    for (var i = 0; i < t.length; i++) {
      var n = t[i];
      if (n.type === e && n.listener === a && fh(n.optionsOrUseCapture) === l)
        return i;
    }
    return -1;
  }
  Qe.prototype.dispatchEvent = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = F(e);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (a)
        for (var i = 0; i < a.length; i++) {
          var n = a[i];
          l.addEventListener(
            n.type,
            n.attachedListener,
            wi(n.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), a)
        for (i = 0; i < a.length; i++)
          n = a[i], l.removeEventListener(
            n.type,
            n.attachedListener,
            wi(n.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
    }
    return e.dispatchEvent(t);
  }, Qe.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      mh,
      t,
      void 0,
      void 0
    );
  };
  function mh(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), W0(t, e));
  }
  Qe.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      Vr,
      e,
      void 0,
      void 0
    );
    for (var a = e.length - 1; 0 <= a && !mh(e[a], t); a--) ;
  };
  function Vr(t, e) {
    return e.push(t), !1;
  }
  Qe.prototype.blur = function() {
    var t = B(
      this._fragmentFiber
    );
    t !== null && (t = F(t), t = Bn(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      Y0,
      t,
      void 0,
      void 0
    ));
  };
  function Y0(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Qe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      V0,
      t,
      void 0,
      void 0
    );
  };
  function V0(t, e) {
    return t.tag === 6 || (t = F(t), e.observe(t)), !1;
  }
  Qe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        k0,
        t,
        void 0,
        void 0
      );
      for (var a = e = 0; a < oa.length; a++) {
        var l = oa[a];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : oa[e++] = l;
      }
      oa.length = e;
    }
  };
  function k0(t, e) {
    return t.tag === 6 || (t = F(t), e.unobserve(t)), !1;
  }
  var oa = [], kr = !1;
  function Q0(t, e, a) {
    oa.push({
      fragmentInstance: t,
      observer: e,
      instance: a
    }), kr || (kr = !0, P0(function() {
      kr = !1;
      var l = oa;
      oa = [];
      for (var i = 0; i < l.length; i++) {
        var n = l[i];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Qe.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      X0,
      t,
      void 0,
      void 0
    ), t;
  };
  function X0(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      a.selectNodeContents(t), e.push.apply(e, a.getClientRects());
    } else
      t = F(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Qe.prototype.getRootNode = function(t) {
    var e = B(
      this._fragmentFiber
    );
    return e === null ? this : F(e).getRootNode(t);
  }, Qe.prototype.compareDocumentPosition = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    p(
      this._fragmentFiber.child,
      !1,
      Vr,
      a,
      void 0,
      void 0
    );
    var l = F(e);
    if (a.length === 0) {
      if (a = l, V(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (a = e);
      }
      e = this._fragmentFiber;
      var i = l = a.compareDocumentPosition(t);
      return a === t ? i = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = D(e)[1], a === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (t = F(a).compareDocumentPosition(
        t
      ), i = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = F(a[0]), i = F(a[a.length - 1]);
    var n = V(this._fragmentFiber) ? e.parentElement : l;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = e.compareDocumentPosition(t), s = i.compareDocumentPosition(t), m = u & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = l && n && u & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || n && i === t || m || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !n && i === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Z0(
      e,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Z0(t, e, a, l, i) {
    var n = Sl(i);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!n)
        t: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === e || n.alternate === e)) {
              a = !0;
              break t;
            }
            n = n.return;
          }
          a = !1;
        }
      return a;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = i.ownerDocument, i === n || i === n.documentElement || i === n.body;
      t: {
        for (n = e, e = B(e); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== e && n.alternate !== e)) {
            n = !0;
            break t;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!n) && !(e = n === a) && (e = q(
      a,
      n,
      Tt
    ), e === null ? e = !1 : (p(
      e,
      !0,
      Yt,
      n,
      a
    ), n = I, I = null, e = n !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!n) && !(e = n === l) && (e = q(
      l,
      n,
      Tt
    ), e === null ? e = !1 : (p(
      e,
      !0,
      ct,
      n,
      l
    ), n = I, wt = I = null, e = n !== null)), e) : !1;
  }
  function hh(t, e) {
    var a = t.ownerDocument.createRange();
    a.selectNodeContents(t), t = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Qe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      Vr,
      e,
      void 0,
      void 0
    );
    var a = t !== !1;
    if (e.length === 0) {
      var l = D(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || B(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = F(l), hh(t, a);
        return;
      }
      if (l = F(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = a ? e.length - 1 : 0; l !== (a ? -1 : e.length); ) {
      var i = e[l];
      i.tag === 6 ? (i = F(i), hh(i, a)) : F(i).scrollIntoView(t), l += a ? -1 : 1;
    }
  };
  function K0(t, e) {
    return t = F(t), bh(t, e), !1;
  }
  function bh(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function vh(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l];
        t.addEventListener(
          i.type,
          i.attachedListener,
          wi(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(n) {
      for (var u = 0, s = 0; s < oa.length; s++) {
        var m = oa[s];
        (m.fragmentInstance !== e || m.observer !== n || m.instance !== t) && (oa[u++] = m);
      }
      oa.length = u, n.observe(t);
    }), bh(t, e));
  }
  function J0(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l];
        t.removeEventListener(
          i.type,
          i.attachedListener,
          wi(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(n) {
      typeof n.rootMargin == "string" ? Q0(
        e,
        n,
        t
      ) : n.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Qr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (e = e.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Qr(a), iu(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function $0(t, e, a, l) {
    for (; t.nodeType === 1; ) {
      var i = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[Pi])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== i.rel || t.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || t.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (i.src == null ? null : i.src) || t.getAttribute("type") !== (i.type == null ? null : i.type) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var n = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = ea(t.nextSibling), t === null) break;
    }
    return null;
  }
  function F0(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = ea(t.nextSibling), t === null)) return null;
    return t;
  }
  function gh(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = ea(t.nextSibling), t === null)) return null;
    return t;
  }
  function Xr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Zr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function I0(t, e) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || a.readyState !== "loading")
      e();
    else {
      var l = function() {
        e(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function ea(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Kr = null;
  function ph(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (e === 0)
            return ea(t.nextSibling);
          e--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function yh(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (e === 0) return t;
          e--;
        } else a !== "/$" && a !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function W0(t, e) {
    function a() {
      l = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var l = !1;
    try {
      t.ownerDocument.addEventListener("focus", a, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function P0(t) {
    nh(function() {
      nh(function(e) {
        return t(e);
      });
    });
  }
  function xh(t, e, a) {
    switch (e = Bn(a), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function Sh(t, e, a) {
    for (var l in a) {
      var i = a[l];
      a.hasOwnProperty(l) && i != null && Mt(t, e, l, null, j0, i);
    }
    a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ha && (t.onclick = null), iu(t);
  }
  function Jr(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    iu(t);
  }
  var aa = /* @__PURE__ */ new Map(), Th = /* @__PURE__ */ new Set();
  function Hn(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ya = at.d;
  at.d = {
    f: tg,
    r: eg,
    D: ag,
    C: lg,
    L: ig,
    m: ng,
    X: cg,
    S: ug,
    M: sg
  };
  function tg() {
    var t = Ya.f(), e = cc();
    return t || e;
  }
  function eg(t) {
    var e = Il(t);
    e !== null && e.tag === 5 && e.type === "form" ? Ed(e) : Ya.r(t);
  }
  var Di = typeof document > "u" ? null : document;
  function Ch(t, e, a) {
    var l = Di;
    if (l && typeof e == "string" && e) {
      var i = Je(e);
      i = 'link[rel="' + t + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), Th.has(i) || (Th.add(i), t = { rel: t, crossOrigin: a, href: e }, l.querySelector(i) === null && (e = l.createElement("link"), ve(e, "link", t), ce(e), l.head.appendChild(e)));
    }
  }
  function ag(t) {
    Ya.D(t), Ch("dns-prefetch", t, null);
  }
  function lg(t, e) {
    Ya.C(t, e), Ch("preconnect", t, e);
  }
  function ig(t, e, a) {
    Ya.L(t, e, a);
    var l = Di;
    if (l && t && e) {
      var i = 'link[rel="preload"][as="' + Je(e) + '"]';
      e === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + Je(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + Je(
        a.imageSizes
      ) + '"]')) : i += '[href="' + Je(t) + '"]';
      var n = i;
      switch (e) {
        case "style":
          n = Ui(t);
          break;
        case "script":
          n = Bi(t);
      }
      if (!(aa.has(n) || (t = Z(
        {
          rel: "preload",
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), aa.set(n, t), l.querySelector(i) !== null || e === "style" && l.querySelector(Gn(n)) || e === "script" && l.querySelector(Ln(n))))) {
        var u = l.createElement("link");
        ve(u, "link", t), e === "style" && (u[lu] = !0, u.onload = u.onerror = function() {
          Uo(u);
        }), ce(u), l.head.appendChild(u);
      }
    }
  }
  function ng(t, e) {
    Ya.m(t, e);
    var a = Di;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", i = 'link[rel="modulepreload"][as="' + Je(l) + '"][href="' + Je(t) + '"]', n = i;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = Bi(t);
      }
      if (!aa.has(n) && (t = Z({ rel: "modulepreload", href: t }, e), aa.set(n, t), a.querySelector(i) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ln(n)))
              return;
        }
        l = a.createElement("link"), ve(l, "link", t), ce(l), a.head.appendChild(l);
      }
    }
  }
  function ug(t, e, a) {
    Ya.S(t, e, a);
    var l = Di;
    if (l && t) {
      var i = Wl(l).hoistableStyles, n = Ui(t);
      e = e || "default";
      var u = i.get(n);
      if (!u) {
        var s = { loading: 0, preload: null };
        if (u = l.querySelector(
          Gn(n)
        ))
          s.loading = 5;
        else {
          t = Z(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = aa.get(n)) && $r(t, a);
          var m = u = l.createElement("link");
          ce(m), ve(m, "link", t), m._p = new Promise(function(S, A) {
            m.onload = S, m.onerror = A;
          }), m.addEventListener("load", function() {
            s.loading |= 1;
          }), m.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, hc(u, e, l);
        }
        u = {
          type: "stylesheet",
          instance: u,
          count: 1,
          state: s
        }, i.set(n, u);
      }
    }
  }
  function cg(t, e) {
    Ya.X(t, e);
    var a = Di;
    if (a && t) {
      var l = Wl(a).hoistableScripts, i = Bi(t), n = l.get(i);
      n || (n = a.querySelector(Ln(i)), n || (t = Z({ src: t, async: !0 }, e), (e = aa.get(i)) && Fr(t, e), n = a.createElement("script"), ce(n), ve(n, "link", t), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(i, n));
    }
  }
  function sg(t, e) {
    Ya.M(t, e);
    var a = Di;
    if (a && t) {
      var l = Wl(a).hoistableScripts, i = Bi(t), n = l.get(i);
      n || (n = a.querySelector(Ln(i)), n || (t = Z({ src: t, async: !0, type: "module" }, e), (e = aa.get(i)) && Fr(t, e), n = a.createElement("script"), ce(n), ve(n, "link", t), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, l.set(i, n));
    }
  }
  function Eh(t, e, a, l) {
    var i = (i = da.current) ? Hn(i) : null;
    if (!i) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Ui(a.href), e = Wl(
          i
        ).hoistableStyles, l = e.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = Ui(a.href);
          var n = Wl(
            i
          ).hoistableStyles, u = n.get(t);
          if (u || (i = i.ownerDocument || i, u = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, u), (n = i.querySelector(
            Gn(t)
          )) ? n._p || (u.instance = n, u.state.loading = 5) : (n = aa.get(t), n || (n = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, aa.set(t, n)), rg(
            i,
            t,
            n,
            u.state
          ))), e && l === null)
            throw Error(r(528, ""));
          return u;
        }
        if (e && l !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (a = Bi(a), e = Wl(
          i
        ).hoistableScripts, l = e.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function Ui(t) {
    return 'href="' + Je(t) + '"';
  }
  function Gn(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Nh(t) {
    return Z({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function rg(t, e, a, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[lu] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[lu] = !0, e.onload = e.onerror = Uo.bind(null, e), ve(e, "link", a), ce(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function Bi(t) {
    return '[src="' + Je(t) + '"]';
  }
  function Ln(t) {
    return "script[async]" + t;
  }
  function Oh(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Je(a.href) + '"]'
          );
          if (l)
            return e.instance = l, ce(l), l;
          var i = Z({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), ce(l), ve(l, "style", i), hc(l, a.precedence, t), e.instance = l;
        case "stylesheet":
          i = Ui(a.href);
          var n = t.querySelector(
            Gn(i)
          );
          if (n)
            return e.state.loading |= 4, e.instance = n, ce(n), n;
          l = Nh(a), (i = aa.get(i)) && $r(l, i), n = (t.ownerDocument || t).createElement("link"), ce(n);
          var u = n;
          return u._p = new Promise(function(s, m) {
            u.onload = s, u.onerror = m;
          }), ve(n, "link", l), e.state.loading |= 4, hc(n, a.precedence, t), e.instance = n;
        case "script":
          return n = Bi(a.src), (i = t.querySelector(
            Ln(n)
          )) ? (e.instance = i, ce(i), i) : (l = a, (i = aa.get(n)) && (l = Z({}, a), Fr(l, i)), t = t.ownerDocument || t, i = t.createElement("script"), ce(i), ve(i, "link", l), t.head.appendChild(i), e.instance = i);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, hc(l, a.precedence, t));
    return e.instance;
  }
  function hc(t, e, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = l.length ? l[l.length - 1] : null, n = i, u = 0; u < l.length; u++) {
      var s = l[u];
      if (s.dataset.precedence === e) n = s;
      else if (n !== i) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function $r(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Fr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var bc = null;
  function Ah(t, e, a) {
    if (bc === null) {
      var l = /* @__PURE__ */ new Map(), i = bc = /* @__PURE__ */ new Map();
      i.set(a, l);
    } else
      i = bc, l = i.get(a), l || (l = /* @__PURE__ */ new Map(), i.set(a, l));
    if (l.has(t)) return l;
    for (l.set(t, null), a = a.getElementsByTagName(t), i = 0; i < a.length; i++) {
      var n = a[i];
      if (!(n[Pi] || n[fe] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var u = n.getAttribute(e) || "";
        u = t + u;
        var s = l.get(u);
        s ? s.push(n) : l.set(u, [n]);
      }
    }
    return l;
  }
  function Ir(t, e, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function og(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function jh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function zh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function _h(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Rh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += _h(e), t.suspenseyImages.push(e)), t = mg.bind(t), e.decode().then(t, t));
  }
  function fg(t, e, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = Ui(l.href), n = e.querySelector(
          Gn(i)
        );
        if (n) {
          e = n._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = qn.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = n, ce(n);
          return;
        }
        n = e.ownerDocument || e, l = Nh(l), (i = aa.get(i)) && $r(l, i), n = n.createElement("link"), ce(n);
        var u = n;
        u._p = new Promise(function(s, m) {
          u.onload = s, u.onerror = m;
        }), ve(n, "link", l), a.instance = n;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = qn.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var vc = 0;
  function dg(t, e) {
    return t.stylesheets && t.count === 0 && pc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && pc(t, t.stylesheets), t.unsuspend) {
          var n = t.unsuspend;
          t.unsuspend = null, n();
        }
      }, 6e4 + e);
      0 < t.imgBytes && vc === 0 && (vc = 62500 * _0());
      var i = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && pc(t, t.stylesheets), t.unsuspend)) {
            var n = t.unsuspend;
            t.unsuspend = null, n();
          }
        },
        (t.imgBytes > vc ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(i);
      };
    } : null;
  }
  function Mh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) pc(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function qn() {
    this.count--, Mh(this);
  }
  function mg() {
    this.imgCount--, Mh(this);
  }
  var gc = null;
  function pc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, gc = /* @__PURE__ */ new Map(), e.forEach(hg, t), gc = null, qn.call(t));
  }
  function hg(t, e) {
    if (!(e.state.loading & 4)) {
      var a = gc.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), gc.set(t, a);
        for (var i = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < i.length; n++) {
          var u = i[n];
          (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (a.set(u.dataset.precedence, u), l = u);
        }
        l && a.set(null, l);
      }
      i = e.instance, u = i.getAttribute("data-precedence"), n = a.get(u) || l, n === l && a.set(null, i), a.set(u, i), this.count++, l = qn.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), n ? n.parentNode.insertBefore(i, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Hi = {
    $$typeof: $t,
    Provider: null,
    Consumer: null,
    _currentValue: Xe,
    _currentValue2: Xe,
    _threadCount: 0
  };
  function bg(t, e, a, l, i, n, u, s, m) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rc(0), this.hiddenUpdates = Rc(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = n, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function wh(t, e, a, l, i, n, u, s, m, S, A, _) {
    return t = new bg(
      t,
      e,
      a,
      u,
      m,
      S,
      A,
      _,
      s
    ), e = 1, n === !0 && (e |= 24), n = Ae(3, null, null, e), t.current = n, n.stateNode = t, e = ds(), e.refCount++, t.pooledCache = e, e.refCount++, n.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: e
    }, vs(n), t;
  }
  function Dh(t) {
    return t ? (t = ri, t) : ri;
  }
  function Uh(t, e, a, l, i, n) {
    i = Dh(i), l.context === null ? l.context = i : l.pendingContext = i, l = Pa(e), l.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (l.callback = n), a = tl(t, l, e), a !== null && (Re(a, t, e), gn(a, t, e));
  }
  function Bh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function Wr(t, e) {
    Bh(t, e), (t = t.alternate) && Bh(t, e);
  }
  function Hh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Nl(t, 67108864);
      e !== null && Re(e, t, 67108864), Wr(t, 67108864);
    }
  }
  function Gh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ke();
      e = Mc(e);
      var a = Nl(t, e);
      a !== null && Re(a, t, e), Wr(t, e);
    }
  }
  var Gi = !0;
  function vg(t, e, a, l) {
    var i = K.T;
    K.T = null;
    var n = at.p;
    try {
      at.p = 2, Pr(t, e, a, l);
    } finally {
      at.p = n, K.T = i;
    }
  }
  function gg(t, e, a, l) {
    var i = K.T;
    K.T = null;
    var n = at.p;
    try {
      at.p = 8, Pr(t, e, a, l);
    } finally {
      at.p = n, K.T = i;
    }
  }
  function Pr(t, e, a, l) {
    if (Gi) {
      var i = to(l);
      if (i === null)
        Dr(
          t,
          e,
          l,
          yc,
          a
        ), qh(t, l);
      else if (yg(
        i,
        t,
        e,
        a,
        l
      ))
        l.stopPropagation();
      else if (qh(t, l), e & 4 && -1 < pg.indexOf(t)) {
        for (; i !== null; ) {
          var n = Il(i);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var u = xl(n.pendingLanes);
                  if (u !== 0) {
                    var s = n;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; u; ) {
                      var m = 1 << 31 - Be(u);
                      s.entanglements[1] |= m, u &= ~m;
                    }
                    Ea(n), (Nt & 6) === 0 && (ic = xe() + 500, wn(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = Nl(n, 2), s !== null && Re(s, n, 2), cc(), Wr(n, 2);
            }
          if (n = to(l), n === null && Dr(
            t,
            e,
            l,
            yc,
            a
          ), n === i) break;
          i = n;
        }
        i !== null && l.stopPropagation();
      } else
        Dr(
          t,
          e,
          l,
          null,
          a
        );
    }
  }
  function to(t) {
    return t = Lc(t), eo(t);
  }
  var yc = null;
  function eo(t) {
    if (yc = null, t = Sl(t), t !== null) {
      var e = j(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = M(e), t !== null) return t;
          t = null;
        } else if (a === 31) {
          if (t = E(e), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return yc = t, null;
  }
  function Lh(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (N()) {
          case H:
            return 2;
          case J:
            return 8;
          case lt:
          case At:
            return 32;
          case Lt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ao = !1, dl = null, ml = null, hl = null, Yn = /* @__PURE__ */ new Map(), Vn = /* @__PURE__ */ new Map(), bl = [], pg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function qh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        dl = null;
        break;
      case "dragenter":
      case "dragleave":
        ml = null;
        break;
      case "mouseover":
      case "mouseout":
        hl = null;
        break;
      case "pointerover":
      case "pointerout":
        Yn.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Vn.delete(e.pointerId);
    }
  }
  function kn(t, e, a, l, i, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: e,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: n,
      targetContainers: [i]
    }, e !== null && (e = Il(e), e !== null && Hh(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t);
  }
  function yg(t, e, a, l, i) {
    switch (e) {
      case "focusin":
        return dl = kn(
          dl,
          t,
          e,
          a,
          l,
          i
        ), !0;
      case "dragenter":
        return ml = kn(
          ml,
          t,
          e,
          a,
          l,
          i
        ), !0;
      case "mouseover":
        return hl = kn(
          hl,
          t,
          e,
          a,
          l,
          i
        ), !0;
      case "pointerover":
        var n = i.pointerId;
        return Yn.set(
          n,
          kn(
            Yn.get(n) || null,
            t,
            e,
            a,
            l,
            i
          )
        ), !0;
      case "gotpointercapture":
        return n = i.pointerId, Vn.set(
          n,
          kn(
            Vn.get(n) || null,
            t,
            e,
            a,
            l,
            i
          )
        ), !0;
    }
    return !1;
  }
  function Yh(t) {
    var e = Sl(t.target);
    if (e !== null) {
      var a = j(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = M(a), e !== null) {
            t.blockedOn = e, Mo(t.priority, function() {
              Gh(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = E(a), e !== null) {
            t.blockedOn = e, Mo(t.priority, function() {
              Gh(a);
            });
            return;
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function xc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = to(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        Gc = l, a.target.dispatchEvent(l), Gc = null;
      } else
        return e = Il(a), e !== null && Hh(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function Vh(t, e, a) {
    xc(t) && a.delete(e);
  }
  function xg() {
    ao = !1, dl !== null && xc(dl) && (dl = null), ml !== null && xc(ml) && (ml = null), hl !== null && xc(hl) && (hl = null), Yn.forEach(Vh), Vn.forEach(Vh);
  }
  function Sc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, ao || (ao = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      xg
    )));
  }
  var Tc = null;
  function kh(t) {
    Tc !== t && (Tc = t, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Tc === t && (Tc = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], l = t[e + 1], i = t[e + 2];
          if (typeof l != "function") {
            if (eo(l || a) === null)
              continue;
            break;
          }
          var n = Il(a);
          n !== null && (t.splice(e, 3), e -= 3, Hs(
            n,
            {
              pending: !0,
              data: i,
              method: a.method,
              action: l
            },
            l,
            i
          ));
        }
      }
    ));
  }
  function Li(t) {
    function e(m) {
      return Sc(m, t);
    }
    dl !== null && Sc(dl, t), ml !== null && Sc(ml, t), hl !== null && Sc(hl, t), Yn.forEach(e), Vn.forEach(e);
    for (var a = 0; a < bl.length; a++) {
      var l = bl[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < bl.length && (a = bl[0], a.blockedOn === null); )
      Yh(a), a.blockedOn === null && bl.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var i = a[l], n = a[l + 1], u = i[Oe] || null;
        if (typeof n == "function")
          u || kh(a);
        else if (u) {
          var s = null;
          if (n && n.hasAttribute("formAction")) {
            if (i = n, u = n[Oe] || null)
              s = u.formAction;
            else if (eo(i) !== null) continue;
          } else s = u.action;
          typeof s == "function" ? a[l + 1] = s : (a.splice(l, 3), l -= 3), kh(a);
        }
      }
  }
  function Qh() {
    function t(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(u) {
            return i = u;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      i !== null && (i(), i = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, i = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), i !== null && (i(), i = null);
      };
    }
  }
  function lo(t) {
    this._internalRoot = t;
  }
  Cc.prototype.render = lo.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var a = e.current, l = ke();
    Uh(a, l, t, e, null, null);
  }, Cc.prototype.unmount = lo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Uh(t.current, 2, null, t, null, null), cc(), e[Fl] = null;
    }
  };
  function Cc(t) {
    this._internalRoot = t;
  }
  Cc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Ro();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < bl.length && e !== 0 && e < bl[a].priority; a++) ;
      bl.splice(a, 0, t), a === 0 && Yh(t);
    }
  };
  var Xh = f.version;
  if (Xh !== "19.3.1")
    throw Error(
      r(
        527,
        Xh,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = R(e), t = t !== null ? O(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Sg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: K,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ec = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ec.isDisabled && Ec.supportsFiber)
      try {
        Fi = Ec.inject(
          Sg
        ), Ue = Ec;
      } catch {
      }
  }
  return Qn.createRoot = function(t, e) {
    if (!v(t)) throw Error(r(299));
    var a = !1, l = "", i = Dd, n = Ud, u = Bd;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (n = e.onCaughtError), e.onRecoverableError !== void 0 && (u = e.onRecoverableError)), e = wh(
      t,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      i,
      n,
      u,
      Qh
    ), t[Fl] = e.current, wr(t), new lo(e);
  }, Qn.hydrateRoot = function(t, e, a) {
    if (!v(t)) throw Error(r(299));
    var l = !1, i = "", n = Dd, u = Ud, s = Bd, m = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (s = a.onRecoverableError), a.formState !== void 0 && (m = a.formState)), e = wh(
      t,
      1,
      !0,
      e,
      a ?? null,
      l,
      i,
      m,
      n,
      u,
      s,
      Qh
    ), e.context = Dh(null), a = e.current, l = ke(), l = Mc(l), i = Pa(l), i.callback = null, tl(a, i, l), a = l, e.current.lanes = a, Wi(e, a), Ea(e), t[Fl] = e.current, wr(t), new Cc(e);
  }, Qn.version = "19.3.1", Qn;
}
var Ph;
function $g() {
  if (Ph) return no.exports;
  Ph = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), no.exports = Jg(), no.exports;
}
var Fg = $g();
const Ig = `:where([data-artifact-theme=parchment]),:where([data-artifact-theme=parchment-cipher]){--artifact-primary: #8c2f39;--artifact-accent: #b45309;--artifact-surface: #f4ead5;--artifact-text: #2c2015;--artifact-border: #a68b67;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: Georgia, "Palatino Linotype", serif;--artifact-radius: 8px;--artifact-surface-elevated: #fbf5e6;--artifact-surface-recessed: #e6d6b5}:where([data-artifact-theme=brass-alchemy]){--artifact-primary: #d4a24c;--artifact-accent: #f59e0b;--artifact-surface: #1c1712;--artifact-text: #f5ead6;--artifact-border: #7c5a2b;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 10px}:where([data-artifact-theme=arcane-stone]){--artifact-primary: #8b5cf6;--artifact-accent: #38bdf8;--artifact-surface: #141521;--artifact-text: #e8e7f7;--artifact-border: #46436b;--artifact-font-display: "Palatino Linotype", Georgia, serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 10px}:where([data-artifact-theme=obsidian-vault]){--artifact-primary: #e11d48;--artifact-accent: #fbbf24;--artifact-surface: #0d0c12;--artifact-text: #f3f1f5;--artifact-border: #4b2334;--artifact-font-display: Georgia, serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 10px}:where([data-artifact-theme=tavern-wood]){--artifact-primary: #b45309;--artifact-accent: #d97706;--artifact-surface: #2b1b12;--artifact-text: #f5e7d0;--artifact-border: #6b4423;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px;--artifact-surface-elevated: #3a2619;--artifact-surface-recessed: #1f130c}:where([data-artifact-theme=specimen]){--artifact-primary: #d97706;--artifact-accent: #f59e0b;--artifact-surface: #1f1912;--artifact-text: #efe2c6;--artifact-border: #6b4f2b;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px;--artifact-surface-elevated: #2a2219;--artifact-surface-recessed: #16110c}:where([data-artifact-theme=wanted]){--artifact-primary: #92400e;--artifact-accent: #b91c1c;--artifact-surface: #efe0be;--artifact-text: #291a0d;--artifact-border: #78552b;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px;--artifact-surface-elevated: #f6ebd2;--artifact-surface-recessed: #dec89b}:where([data-artifact-theme=blueprint]){--artifact-primary: #38bdf8;--artifact-accent: #0284c7;--artifact-surface: #0f2942;--artifact-text: #e0f2fe;--artifact-border: #3b82b6;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px;--artifact-surface-elevated: #163859;--artifact-surface-recessed: #0a1e33}:where([data-artifact-theme=bestiary]){--artifact-primary: #991b1b;--artifact-accent: #4d7c0f;--artifact-surface: #ece4cc;--artifact-text: #262118;--artifact-border: #8c7d5c;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px;--artifact-surface-elevated: #f5efe0;--artifact-surface-recessed: #dcd1b2}:where([data-artifact-theme=tablet]){--artifact-primary: #a8a29e;--artifact-accent: #d97706;--artifact-surface: #292524;--artifact-text: #e7e5e4;--artifact-border: #57534e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px;--artifact-surface-elevated: #36312f;--artifact-surface-recessed: #1c1917}:where([data-artifact-theme=pamphlet]){--artifact-primary: #b91c1c;--artifact-accent: #a16207;--artifact-surface: #f2ead7;--artifact-text: #1f1b16;--artifact-border: #78716c;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 2px;--artifact-surface-elevated: #faf4e6;--artifact-surface-recessed: #e2d6bc}:where([data-artifact-theme=ledger]){--artifact-primary: #047857;--artifact-accent: #b91c1c;--artifact-surface: #f3efe2;--artifact-text: #1f2924;--artifact-border: #8b9b8e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px;--artifact-surface-elevated: #faf7ee;--artifact-surface-recessed: #e4decb}:where([data-artifact-theme=cyber-crt]),:where([data-artifact-theme=crt]),:where([data-artifact-theme=netrunner-terminal]){--artifact-primary: #22c55e;--artifact-accent: #06b6d4;--artifact-surface: #09110d;--artifact-text: #d1fae5;--artifact-border: #1f6f46;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px;--artifact-surface-elevated: #0f1d16;--artifact-surface-recessed: #040a07}:where([data-artifact-theme=rusted-boiler]),:where([data-artifact-theme=weathered-metal]){--artifact-primary: #c25934;--artifact-accent: #fb923c;--artifact-surface: #1a1413;--artifact-text: #efe2dc;--artifact-border: #6b3b2c;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px;--artifact-surface-elevated: #261e1c;--artifact-surface-recessed: #120d0c}:where([data-artifact-theme=phone]){--artifact-primary: #3b82f6;--artifact-accent: #60a5fa;--artifact-surface: #0f172a;--artifact-text: #f1f5f9;--artifact-border: #334155;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 14px;--artifact-surface-elevated: #1e293b;--artifact-surface-recessed: #090f1d}:where([data-artifact-theme=netlog]){--artifact-primary: #f43f5e;--artifact-accent: #fb7185;--artifact-surface: #12090d;--artifact-text: #ffe4e6;--artifact-border: #881337;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px;--artifact-surface-elevated: #1e0f16;--artifact-surface-recessed: #0a0507}:where([data-artifact-theme=holoboard]){--artifact-primary: #06b6d4;--artifact-accent: #a855f7;--artifact-surface: #071521;--artifact-text: #e0f2fe;--artifact-border: #0e7490;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 8px;--artifact-surface-elevated: #0c2235;--artifact-surface-recessed: #040d15}:where([data-artifact-theme=memo]){--artifact-primary: #2563eb;--artifact-accent: #475569;--artifact-surface: #f8fafc;--artifact-text: #0f172a;--artifact-border: #cbd5e1;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #e2e8f0}:where([data-artifact-theme=laptop]){--artifact-primary: #6366f1;--artifact-accent: #818cf8;--artifact-surface: #11131a;--artifact-text: #e2e8f0;--artifact-border: #31374a;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 8px;--artifact-surface-elevated: #1b1f2b;--artifact-surface-recessed: #0a0c11}:where([data-artifact-theme=cctv]){--artifact-primary: #ef4444;--artifact-accent: #a3e635;--artifact-surface: #0b0e0c;--artifact-text: #d4d4d8;--artifact-border: #3f3f46;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 2px;--artifact-surface-elevated: #151a17;--artifact-surface-recessed: #050706}:where([data-artifact-theme=datashard]){--artifact-primary: #eab308;--artifact-accent: #06b6d4;--artifact-surface: #121210;--artifact-text: #fef9c3;--artifact-border: #713f12;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px;--artifact-surface-elevated: #1d1d19;--artifact-surface-recessed: #090908}:where([data-artifact-theme=contract]){--artifact-primary: #ec4899;--artifact-accent: #f59e0b;--artifact-surface: #141118;--artifact-text: #f5f3ff;--artifact-border: #6b21a8;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px;--artifact-surface-elevated: #201b27;--artifact-surface-recessed: #0b090e}:where([data-artifact-theme=pass]){--artifact-primary: #0d9488;--artifact-accent: #f59e0b;--artifact-surface: #f0fdfa;--artifact-text: #134e4a;--artifact-border: #5eead4;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 8px;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #ccfbf1}:where([data-artifact-theme=medical]){--artifact-primary: #0284c7;--artifact-accent: #10b981;--artifact-surface: #f0f9ff;--artifact-text: #0c4a6e;--artifact-border: #7dd3fc;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 6px;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #e0f2fe}:where([data-artifact-theme=evidence]),:where([data-artifact-theme=archival-dossier]){--artifact-primary: #991b1b;--artifact-accent: #b45309;--artifact-surface: #f1e5cb;--artifact-text: #231b12;--artifact-border: #9c835e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 4px;--artifact-surface-elevated: #f8efe0;--artifact-surface-recessed: #e2d1ae}:where([data-artifact-theme=espionage-microfiche]){--artifact-primary: #cbd5e1;--artifact-accent: #94a3b8;--artifact-surface: #161b22;--artifact-text: #e2e8f0;--artifact-border: #475569;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 3px;--artifact-surface-elevated: #1e2530;--artifact-surface-recessed: #0f1318}:where([data-artifact-theme=receipt]){--artifact-primary: #374151;--artifact-accent: #6b7280;--artifact-surface: #f9fafb;--artifact-text: #111827;--artifact-border: #d1d5db;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 2px;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #f3f4f6}:where([data-artifact-theme=newspaper]){--artifact-primary: #18181b;--artifact-accent: #71717a;--artifact-surface: #eae6dc;--artifact-text: #18181b;--artifact-border: #a19b8e;--artifact-font-display: Georgia, "Times New Roman", serif;--artifact-font-body: Georgia, "Times New Roman", serif;--artifact-radius: 2px;--artifact-surface-elevated: #f4f1ea;--artifact-surface-recessed: #dcd6c8}:where([data-artifact-theme=polaroid]){--artifact-primary: #27272a;--artifact-accent: #d97706;--artifact-surface: #fafaf9;--artifact-text: #1c1917;--artifact-border: #d6d3d1;--artifact-font-display: system-ui, -apple-system, "Segoe UI", sans-serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px;--artifact-surface-elevated: #ffffff;--artifact-surface-recessed: #e7e5e4}:where([data-artifact-theme=postcard]){--artifact-primary: #be123c;--artifact-accent: #1d4ed8;--artifact-surface: #fdf6e7;--artifact-text: #292524;--artifact-border: #c7b299;--artifact-font-display: Georgia, "Palatino Linotype", serif;--artifact-font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;--artifact-radius: 4px;--artifact-surface-elevated: #fffdf7;--artifact-surface-recessed: #f1e4c9}:where([data-artifact-theme=telegram]){--artifact-primary: #92400e;--artifact-accent: #b45309;--artifact-surface: #f5e6c4;--artifact-text: #291f14;--artifact-border: #a18150;--artifact-font-display: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-font-body: ui-monospace, "Cascadia Code", Consolas, monospace;--artifact-radius: 3px;--artifact-surface-elevated: #fcf2d9;--artifact-surface-recessed: #e7d2a4}.bf-theme-root{--bf-surface: var(--artifact-surface, #2b1b12);--bf-surface-elevated: var( --artifact-surface-elevated, color-mix(in srgb, var(--bf-surface) 84%, var(--artifact-text, #f5e7d0) 16%) );--bf-surface-recessed: var( --artifact-surface-recessed, color-mix(in srgb, var(--bf-surface) 88%, #000000 12%) );--bf-primary: var(--artifact-primary, #b45309);--bf-accent: var(--artifact-accent, #d97706);--bf-text: var(--artifact-text, #f5e7d0);--bf-text-muted: var( --artifact-muted, color-mix(in srgb, var(--bf-text) 68%, transparent) );--bf-border: var(--artifact-border, #6b4423);--bf-font-display: var(--artifact-font-display, Georgia, "Palatino Linotype", serif);--bf-font-body: var(--artifact-font-body, system-ui, -apple-system, "Segoe UI", sans-serif);--bf-radius: var(--artifact-radius, 6px);--bf-accent-contrast: #f8fafc;--bf-glow: color-mix(in srgb, var(--bf-accent) 32%, transparent);--bf-stamp: var(--bf-primary);--bf-danger: #f87171;--bf-success: #4ade80;--bf-warning: #fbbf24;--bf-card-shadow: 0 10px 22px rgba(0, 0, 0, .36);position:relative;background-color:var(--bf-surface);color:var(--bf-text);font-family:var(--bf-font-body);border:1.5px solid var(--bf-border);border-radius:var(--bf-radius);box-sizing:border-box;box-shadow:inset 0 0 36px #00000040}.bf-theme-root *,.bf-theme-root *:before,.bf-theme-root *:after{box-sizing:border-box}.bf-theme-root[data-artifact-theme=brass-alchemy],.bf-theme-root[data-artifact-theme=arcane-stone],.bf-theme-root[data-artifact-theme=obsidian-vault],.bf-theme-root[data-artifact-theme=tavern-wood],.bf-theme-root[data-artifact-theme=specimen],.bf-theme-root[data-artifact-theme=blueprint],.bf-theme-root[data-artifact-theme=tablet],.bf-theme-root[data-artifact-theme=cyber-crt],.bf-theme-root[data-artifact-theme=crt],.bf-theme-root[data-artifact-theme=netrunner-terminal],.bf-theme-root[data-artifact-theme=rusted-boiler],.bf-theme-root[data-artifact-theme=weathered-metal],.bf-theme-root[data-artifact-theme=phone],.bf-theme-root[data-artifact-theme=netlog],.bf-theme-root[data-artifact-theme=holoboard],.bf-theme-root[data-artifact-theme=laptop],.bf-theme-root[data-artifact-theme=cctv],.bf-theme-root[data-artifact-theme=datashard],.bf-theme-root[data-artifact-theme=contract],.bf-theme-root[data-artifact-theme=espionage-microfiche]{--bf-danger: #f87171;--bf-success: #4ade80;--bf-warning: #fbbf24;--bf-card-shadow: 0 10px 24px rgba(0, 0, 0, .48);box-shadow:inset 0 0 42px #0000007a}.bf-theme-root[data-artifact-theme=parchment],.bf-theme-root[data-artifact-theme=parchment-cipher],.bf-theme-root[data-artifact-theme=wanted],.bf-theme-root[data-artifact-theme=bestiary],.bf-theme-root[data-artifact-theme=pamphlet],.bf-theme-root[data-artifact-theme=ledger],.bf-theme-root[data-artifact-theme=memo],.bf-theme-root[data-artifact-theme=pass],.bf-theme-root[data-artifact-theme=medical],.bf-theme-root[data-artifact-theme=evidence],.bf-theme-root[data-artifact-theme=archival-dossier],.bf-theme-root[data-artifact-theme=receipt],.bf-theme-root[data-artifact-theme=newspaper],.bf-theme-root[data-artifact-theme=polaroid],.bf-theme-root[data-artifact-theme=postcard],.bf-theme-root[data-artifact-theme=telegram]{--bf-danger: #b91c1c;--bf-success: #15803d;--bf-warning: #b45309;--bf-card-shadow: 0 8px 18px rgba(24, 16, 8, .16);box-shadow:inset 0 0 32px #3c280f14}.bf-theme-root[data-artifact-theme=brass-alchemy],.bf-theme-root[data-artifact-theme=arcane-stone],.bf-theme-root[data-artifact-theme=obsidian-vault],.bf-theme-root[data-artifact-theme=tavern-wood],.bf-theme-root[data-artifact-theme=specimen],.bf-theme-root[data-artifact-theme=tablet],.bf-theme-root[data-artifact-theme=cyber-crt],.bf-theme-root[data-artifact-theme=crt],.bf-theme-root[data-artifact-theme=netrunner-terminal],.bf-theme-root[data-artifact-theme=rusted-boiler],.bf-theme-root[data-artifact-theme=weathered-metal],.bf-theme-root[data-artifact-theme=phone],.bf-theme-root[data-artifact-theme=netlog],.bf-theme-root[data-artifact-theme=laptop],.bf-theme-root[data-artifact-theme=cctv],.bf-theme-root[data-artifact-theme=datashard],.bf-theme-root[data-artifact-theme=contract],.bf-theme-root[data-artifact-theme=pass],.bf-theme-root[data-artifact-theme=medical],.bf-theme-root[data-artifact-theme=espionage-microfiche],.bf-theme-root[data-artifact-theme=polaroid]{--bf-accent-contrast: #09090b}.bf-theme-root[data-artifact-theme=tavern-wood]{background-image:radial-gradient(ellipse at center,transparent 35%,rgba(12,6,2,.55) 100%),repeating-linear-gradient(90deg,#ffdcaa0a,#ffdcaa0a 48px,#00000047 48px,#00000047 51px),repeating-linear-gradient(180deg,rgba(255,220,170,.025) 0px,rgba(255,220,170,.025) 2px,transparent 2px,transparent 9px),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.015 0.18' numOctaves='3' seed='7'/%3E%3CfeColorMatrix type='saturate' values='0.35'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)' opacity='0.16'/%3E%3C/svg%3E");border-width:4px}.bf-theme-root[data-artifact-theme=rusted-boiler],.bf-theme-root[data-artifact-theme=weathered-metal]{background-image:radial-gradient(circle at 12% 18%,rgba(194,89,52,.18),transparent 38%),radial-gradient(circle at 88% 82%,rgba(132,58,22,.22),transparent 42%),repeating-linear-gradient(135deg,rgba(255,255,255,.03) 0px,rgba(255,255,255,.03) 1px,transparent 1px,transparent 5px);border-width:3px}.bf-theme-root[data-artifact-theme=cyber-crt],.bf-theme-root[data-artifact-theme=netrunner-terminal],.bf-theme-root[data-artifact-theme=crt]{background-image:radial-gradient(ellipse at top,color-mix(in srgb,var(--bf-primary) 14%,transparent),transparent 60%),radial-gradient(ellipse at bottom right,color-mix(in srgb,var(--bf-accent) 12%,transparent),transparent 55%),repeating-linear-gradient(0deg,color-mix(in srgb,var(--bf-primary) 6%,transparent) 0px,color-mix(in srgb,var(--bf-primary) 6%,transparent) 1px,transparent 1px,transparent 4px);border-width:2px;box-shadow:inset 0 0 40px color-mix(in srgb,var(--bf-primary) 16%,transparent),0 0 20px color-mix(in srgb,var(--bf-primary) 18%,transparent)}.bf-theme-root[data-artifact-theme=holoboard],.bf-theme-root[data-artifact-theme=netlog],.bf-theme-root[data-artifact-theme=cctv],.bf-theme-root[data-artifact-theme=espionage-microfiche]{background-image:radial-gradient(ellipse at top,color-mix(in srgb,var(--bf-primary) 12%,transparent),transparent 65%),repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0px,rgba(255,255,255,.025) 1px,transparent 1px,transparent 4px)}.bf-theme-root[data-artifact-theme=blueprint]{background-image:linear-gradient(rgba(224,242,254,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(224,242,254,.08) 1px,transparent 1px),linear-gradient(rgba(224,242,254,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(224,242,254,.04) 1px,transparent 1px);background-size:64px 64px,64px 64px,16px 16px,16px 16px}.bf-theme-root[data-artifact-theme=parchment],.bf-theme-root[data-artifact-theme=parchment-cipher],.bf-theme-root[data-artifact-theme=wanted],.bf-theme-root[data-artifact-theme=bestiary],.bf-theme-root[data-artifact-theme=pamphlet],.bf-theme-root[data-artifact-theme=evidence],.bf-theme-root[data-artifact-theme=archival-dossier],.bf-theme-root[data-artifact-theme=newspaper],.bf-theme-root[data-artifact-theme=postcard],.bf-theme-root[data-artifact-theme=telegram]{background-image:radial-gradient(ellipse at center,transparent 48%,rgba(70,48,22,.14) 100%),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='2' seed='3'/%3E%3CfeColorMatrix type='saturate' values='0.15'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='0.06'/%3E%3C/svg%3E")}.bf-theme-root[data-artifact-theme=ledger]{background-image:repeating-linear-gradient(180deg,transparent 0px,transparent 27px,color-mix(in srgb,var(--bf-border) 22%,transparent) 27px,color-mix(in srgb,var(--bf-border) 22%,transparent) 28px)}.bf-board-surface{padding:24px;min-height:100%}.bf-board-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:22px;padding-bottom:14px;border-bottom:2px solid color-mix(in srgb,var(--bf-accent) 48%,transparent)}.bf-board-title{margin:0;font-family:var(--bf-font-display);font-size:1.65rem;letter-spacing:.03em;color:var(--bf-text)}.bf-theme-root[data-artifact-theme=cyber-crt] .bf-board-title,.bf-theme-root[data-artifact-theme=netrunner-terminal] .bf-board-title,.bf-theme-root[data-artifact-theme=crt] .bf-board-title{color:var(--bf-primary);text-shadow:0 0 12px color-mix(in srgb,var(--bf-primary) 45%,transparent);animation:bf-crt-flicker 7s infinite}.bf-board-subtitle{margin:4px 0 0;font-size:.88rem;color:var(--bf-text-muted)}.bf-cards-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(268px,1fr));gap:20px;align-items:start}.bf-card{position:relative;background:var(--bf-surface-elevated);color:var(--bf-text);border:1.5px solid var(--bf-border);border-radius:var(--bf-radius);padding:22px 18px 16px;transform:rotate(var(--bf-tilt, 0deg));transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease;box-shadow:var(--bf-card-shadow),inset 0 0 18px #0000000f}.bf-card:hover{transform:rotate(0) translateY(-3px);border-color:var(--bf-accent);box-shadow:0 14px 28px #0006,0 0 16px var(--bf-glow);z-index:2}.bf-theme-root[data-artifact-theme=tavern-wood] .bf-card{background-image:linear-gradient(175deg,#fff0d212,#00000024)}.bf-theme-root[data-artifact-theme=cyber-crt] .bf-card,.bf-theme-root[data-artifact-theme=netrunner-terminal] .bf-card,.bf-theme-root[data-artifact-theme=crt] .bf-card{box-shadow:0 0 14px color-mix(in srgb,var(--bf-primary) 20%,transparent),inset 0 0 18px color-mix(in srgb,var(--bf-primary) 8%,transparent)}.bf-card.bf-is-tearing{animation:bf-tear-off .55s cubic-bezier(.22,.85,.36,1) forwards;pointer-events:none}.bf-card.bf-is-expired{opacity:.62;filter:grayscale(.45)}.bf-pin{position:absolute;top:8px;left:50%;transform:translate(-50%);width:16px;height:16px;border-radius:50%;pointer-events:none}.bf-pin[data-pin=brass-tack]{background:radial-gradient(circle at 35% 35%,#ffe699,#b88424 68%,#5e3f0d);box-shadow:0 2px 4px #0000008c}.bf-pin[data-pin=wax-seal]{width:22px;height:22px;top:5px;background:radial-gradient(circle at 35% 35%,#d63a2f,#8c1712 72%,#520a07);box-shadow:0 2px 5px #0000008c}.bf-pin[data-pin=iron-nail]{width:14px;height:14px;background:radial-gradient(circle at 35% 35%,#a5adb3,#4a5258 70%,#1c2023);box-shadow:0 2px 4px #000000a6}.bf-pin[data-pin=rivet]{width:14px;height:14px;background:radial-gradient(circle at 35% 35%,#cfd8de,#606d77 70%,#2c3338);border:1px solid #1f252a}.bf-pin[data-pin=magnet]{width:24px;height:10px;border-radius:3px;background:linear-gradient(90deg,#b83227,#b83227 50%,#3a444d 50%,#3a444d);box-shadow:0 2px 4px #00000080}.bf-pin[data-pin=holo-clip]{width:36px;height:6px;border-radius:2px;background:var(--bf-primary);box-shadow:0 0 10px color-mix(in srgb,var(--bf-primary) 55%,transparent)}.bf-card-stub{position:relative;padding:18px 16px 24px;border-radius:var(--bf-radius);transform:rotate(var(--bf-tilt, 0deg));background:var(--bf-surface-recessed);color:var(--bf-text);border:1.5px dashed var(--bf-border);box-shadow:0 6px 14px #00000047}.bf-theme-root[data-artifact-theme=tavern-wood] .bf-card-stub{border-bottom:none;clip-path:polygon(0 0,100% 0,100% 82%,92% 94%,84% 80%,75% 96%,66% 82%,56% 95%,47% 81%,37% 94%,26% 80%,16% 95%,8% 83%,0 92%);padding-bottom:30px}.bf-stub-badge{display:inline-block;margin-top:8px;padding:3px 8px;font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border:1.5px solid var(--bf-stamp);color:var(--bf-stamp);border-radius:3px}.bf-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px}.bf-card-faction{font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--bf-text-muted)}.bf-risk-badge{font-size:.68rem;font-weight:800;letter-spacing:.08em;padding:2px 7px;border-radius:3px;text-transform:uppercase;border:1px solid currentColor;flex-shrink:0}.bf-risk-LOW{color:var(--bf-success)}.bf-risk-MODERATE{color:var(--bf-warning)}.bf-risk-HIGH{color:var(--bf-accent)}.bf-risk-LETHAL{color:#fff;background:var(--bf-danger);border-color:var(--bf-danger)}.bf-card-title{margin:0 0 8px;font-family:var(--bf-font-display);font-size:1.12rem;line-height:1.25;color:var(--bf-text)}.bf-card-summary{margin:0 0 12px;font-size:.86rem;line-height:1.45;color:var(--bf-text)}.bf-meta-row{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:.78rem;margin-bottom:10px;padding:7px 9px;border-radius:4px;background:var(--bf-surface-recessed);border:1px solid color-mix(in srgb,var(--bf-border) 38%,transparent)}.bf-meta-row strong{color:var(--bf-text-muted);font-weight:700}.bf-objectives-list{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:5px}.bf-objective-item{display:flex;align-items:flex-start;gap:7px;font-size:.82rem;line-height:1.35}.bf-objective-item.bf-completed{text-decoration:line-through;opacity:.68}.bf-objective-item.bf-twist-obj{color:var(--bf-danger);font-weight:600}.bf-twist-banner{margin:10px 0;padding:8px 10px;border-radius:4px;border-left:3px solid var(--bf-danger);background:color-mix(in srgb,var(--bf-danger) 12%,transparent);font-size:.8rem;line-height:1.4}.bf-twist-label{display:block;font-size:.68rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--bf-danger);margin-bottom:3px}.bf-stamp-overlay{position:absolute;pointer-events:none;padding:3px 8px;border:2px solid var(--bf-stamp);color:var(--bf-stamp);font-size:.72rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase;opacity:.78;border-radius:3px}.bf-action-btn{width:100%;padding:8px 12px;border:none;border-radius:4px;font-family:var(--bf-font-body);font-size:.84rem;font-weight:700;letter-spacing:.04em;cursor:pointer;background:var(--bf-accent);color:var(--bf-accent-contrast);transition:filter .15s ease,transform .1s ease}.bf-action-btn:hover:not(:disabled){filter:brightness(1.08)}.bf-action-btn:active:not(:disabled){transform:scale(.98)}.bf-action-btn:disabled{opacity:.45;cursor:not-allowed}.bf-gm-bar{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;padding-top:8px;border-top:1px dashed var(--bf-border)}.bf-gm-chip{font-size:.7rem;font-weight:700;padding:3px 7px;border-radius:3px;border:1px solid var(--bf-border);background:transparent;color:var(--bf-text);cursor:pointer}.bf-gm-chip:hover{background:color-mix(in srgb,var(--bf-accent) 18%,transparent);border-color:var(--bf-accent)}.bf-tracker-shell{padding:18px;min-height:100%}.bf-tracker-list{display:flex;flex-direction:column;gap:14px}.bf-tracker-card{position:relative;background:var(--bf-surface-elevated);color:var(--bf-text);border:1.5px solid var(--bf-border);border-radius:var(--bf-radius);padding:14px 16px;box-shadow:var(--bf-card-shadow)}.bf-origin-badge{display:inline-block;font-size:.68rem;font-weight:700;padding:2px 6px;border-radius:3px;background:color-mix(in srgb,var(--bf-accent) 16%,transparent);color:var(--bf-text);border:1px solid color-mix(in srgb,var(--bf-accent) 45%,transparent)}.bf-quest-stamp{display:inline-block;padding:2px 8px;border-radius:3px;font-size:.7rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;border:1.5px solid currentColor;flex-shrink:0}.bf-quest-ACTIVE{color:var(--bf-accent)}.bf-quest-COMPLETED{color:var(--bf-success)}.bf-quest-FAILED{color:var(--bf-danger)}.bf-archive-details{margin-top:18px;border-top:1px solid color-mix(in srgb,var(--bf-border) 55%,transparent);padding-top:12px}.bf-archive-details summary{cursor:pointer;font-weight:700;font-size:.88rem;color:var(--bf-text);margin-bottom:10px}@keyframes bf-tear-off{0%{transform:rotate(var(--bf-tilt, 0deg)) scale(1);opacity:1}28%{transform:rotate(calc(var(--bf-tilt, 0deg) + 5deg)) translateY(-8px) scale(1.03);opacity:1}to{transform:rotate(16deg) translateY(72px) scale(.88);opacity:0}}@keyframes bf-crt-flicker{0%,96%,to{opacity:1}97%{opacity:.86}98%{opacity:.98}99%{opacity:.88}}@media(prefers-reduced-motion:reduce){.bf-card.bf-is-tearing,.bf-theme-root[data-artifact-theme=cyber-crt] .bf-board-title,.bf-theme-root[data-artifact-theme=netrunner-terminal] .bf-board-title,.bf-theme-root[data-artifact-theme=crt] .bf-board-title{animation:none}}`, Wg = ':root,:host{color-scheme:dark;--ta-bg: #09090b;--ta-surface: #18181b;--ta-surface-elevated: #27272a;--ta-surface-recessed: #0f0f12;--ta-border: #27272a;--ta-border-strong: #3f3f46;--ta-text: #f4f4f5;--ta-text-muted: #a1a1aa;--ta-text-subtle: #71717a;--ta-accent: #f59e0b;--ta-accent-hover: #fbbf24;--ta-accent-soft: rgba(245, 158, 11, .14);--ta-accent-border: rgba(245, 158, 11, .45);--ta-accent-contrast: #09090b;--ta-live: #10b981;--ta-live-hover: #34d399;--ta-live-soft: rgba(16, 185, 129, .15);--ta-live-border: rgba(16, 185, 129, .45);--ta-danger: #f43f5e;--ta-danger-soft: rgba(244, 63, 94, .14);--ta-danger-border: rgba(244, 63, 94, .45);--ta-font-sans: "Inter", "Noto Sans Thai", system-ui, -apple-system, sans-serif;--ta-font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;--ta-topbar-height: 48px;--ta-radius-sm: 4px;--ta-radius-md: 6px;--ta-radius-lg: 10px}*,*:before,*:after{box-sizing:border-box}html,body,#root,:host{margin:0;padding:0;height:100%;background:var(--ta-bg);color:var(--ta-text);font-family:var(--ta-font-sans);-webkit-font-smoothing:antialiased}.studio-layout{position:relative;display:grid;grid-template-columns:300px minmax(0,1fr) 336px;grid-template-rows:var(--ta-topbar-height) minmax(0,1fr);height:100%;width:100%;overflow:hidden;background:var(--ta-bg);color:var(--ta-text)}.studio-layout.studio-layout-no-inspector{grid-template-columns:300px minmax(0,1fr)}.studio-layout.studio-layout-fullpage{grid-template-columns:minmax(0,1fr)}.studio-topbar{grid-column:1 / -1;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 12px;height:var(--ta-topbar-height);min-height:var(--ta-topbar-height);background:var(--ta-surface);border-bottom:1px solid var(--ta-border);overflow-x:auto;scrollbar-width:none}.studio-topbar::-webkit-scrollbar{display:none}.studio-topbar-left,.studio-topbar-center,.studio-topbar-right{display:flex;align-items:center;gap:6px;flex-shrink:0}.studio-brand{display:flex;align-items:center;gap:7px;color:var(--ta-text)}.studio-brand-icon{color:var(--ta-accent);flex-shrink:0}.studio-brand h1{margin:0;font-size:.9rem;font-weight:700;letter-spacing:.01em;white-space:nowrap}.studio-badge{font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:2px 6px;border-radius:999px;background:var(--ta-accent-soft);color:var(--ta-accent-hover);border:1px solid var(--ta-accent-border);white-space:nowrap}.studio-badge-warn{background:var(--ta-accent-soft);color:var(--ta-accent-hover);border-color:var(--ta-accent-border)}.studio-tabs{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:var(--ta-radius-md);background:var(--ta-surface-recessed);border:1px solid var(--ta-border)}.studio-tab{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border-radius:var(--ta-radius-sm);border:1px solid transparent;background:transparent;color:var(--ta-text-muted);font-size:.76rem;font-weight:600;font-family:inherit;cursor:pointer;white-space:nowrap;transition:background .12s ease,color .12s ease,border-color .12s ease}.studio-tab:hover{color:var(--ta-text);background:#ffffff0a}.studio-tab.is-active{background:var(--ta-surface-elevated);border-color:var(--ta-border-strong);color:var(--ta-text)}.studio-tab.is-active-live{background:var(--ta-live-soft);border-color:var(--ta-live-border);color:var(--ta-live-hover)}.studio-topbar-select{height:30px;background:var(--ta-surface-recessed);color:var(--ta-text);border:1px solid var(--ta-border-strong);border-radius:var(--ta-radius-md);padding:0 8px;font-size:.78rem;font-family:inherit;max-width:190px}.studio-topbar-select:focus{outline:2px solid var(--ta-accent);outline-offset:1px}.studio-divider{width:1px;height:20px;background:var(--ta-border-strong);margin:0 2px;flex-shrink:0}.studio-sidebar,.studio-inspector{background:var(--ta-surface);overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:12px;min-height:0}.studio-sidebar{border-right:1px solid var(--ta-border)}.studio-sidebar-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:100%;flex-shrink:0}.studio-sidebar-tabs .studio-tab{justify-content:center}.studio-inspector{border-left:1px solid var(--ta-border)}.studio-canvas{overflow-y:auto;padding:18px;background:radial-gradient(circle at top,#18181b 0%,var(--ta-bg) 100%);min-height:0}.studio-canvas.studio-canvas-live{background:#09090b;padding:0;display:flex;flex-direction:column;overflow:hidden}.studio-section{background:var(--ta-surface-recessed);border:1px solid var(--ta-border);border-radius:var(--ta-radius-lg);padding:12px;display:flex;flex-direction:column;gap:10px}.studio-section h2{margin:0;font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--ta-text-muted)}.studio-field{display:flex;flex-direction:column;gap:4px}.studio-field label{font-size:.74rem;font-weight:600;color:var(--ta-text-muted)}.studio-input,.studio-select,.studio-textarea{width:100%;background:var(--ta-bg);color:var(--ta-text);border:1px solid var(--ta-border-strong);border-radius:var(--ta-radius-md);padding:7px 9px;font-size:.82rem;font-family:inherit;transition:border-color .12s ease}.studio-textarea{resize:vertical;min-height:68px}.studio-input:focus,.studio-select:focus,.studio-textarea:focus{outline:none;border-color:var(--ta-accent);box-shadow:0 0 0 2px var(--ta-accent-soft)}.studio-row{display:flex;gap:8px;align-items:center}.studio-row>*{flex:1}.studio-checkbox{display:flex;align-items:center;gap:8px;font-size:.8rem;color:var(--ta-text);cursor:pointer}.studio-checkbox input[type=checkbox]{accent-color:var(--ta-accent)}.studio-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:30px;padding:0 9px;border-radius:var(--ta-radius-md);border:1px solid var(--ta-border-strong);background:var(--ta-surface-elevated);color:var(--ta-text);font-size:.76rem;font-weight:600;font-family:inherit;cursor:pointer;white-space:nowrap;transition:background .12s ease,border-color .12s ease,color .12s ease}.studio-btn:hover:not(:disabled){background:#323236;border-color:#52525b}.studio-btn:disabled{opacity:.45;cursor:not-allowed}.studio-btn-icon{width:30px;padding:0}.studio-btn-primary{background:var(--ta-accent);border-color:var(--ta-accent);color:var(--ta-accent-contrast)}.studio-btn-primary:hover:not(:disabled){background:var(--ta-accent-hover);border-color:var(--ta-accent-hover)}.studio-btn-dirty{background:var(--ta-accent);border-color:var(--ta-accent-hover);color:var(--ta-accent-contrast);box-shadow:0 0 0 2px var(--ta-accent-soft)}.studio-btn-dirty:hover:not(:disabled){background:var(--ta-accent-hover)}.studio-btn-live,.studio-btn-success{background:var(--ta-live);border-color:var(--ta-live);color:#042f2e}.studio-btn-live:hover:not(:disabled),.studio-btn-success:hover:not(:disabled){background:var(--ta-live-hover);border-color:var(--ta-live-hover)}.studio-btn-live-toggle{background:#10b9811a;border-color:#10b98159;color:#6ee7b7}.studio-btn-live-toggle:hover:not(:disabled){background:#10b98133;border-color:#10b9818c;color:#a7f3d0}.studio-btn-live-toggle.is-active{background:#10b981;border-color:#10b981;color:#09090b;box-shadow:0 0 0 2px #10b98138}.studio-btn-live-toggle.is-active:hover:not(:disabled){background:#34d399;border-color:#34d399;color:#09090b}.studio-btn-danger{background:var(--ta-danger-soft);border-color:var(--ta-danger-border);color:#fda4af}.studio-btn-danger:hover:not(:disabled){background:#f43f5e3d;border-color:var(--ta-danger)}.studio-btn-active{background:var(--ta-accent-soft);border-color:var(--ta-accent-border);color:var(--ta-accent-hover)}.studio-list{display:flex;flex-direction:column;gap:6px}.studio-list-item{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 9px;border-radius:var(--ta-radius-md);border:1px solid var(--ta-border);background:var(--ta-surface);cursor:pointer;font-size:.8rem;transition:border-color .12s ease,background .12s ease}.studio-list-item:hover{border-color:var(--ta-border-strong)}.studio-list-item.is-selected{border-color:var(--ta-accent-border);background:var(--ta-accent-soft)}.studio-list-item-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}.studio-mini-actions{display:flex;align-items:center;gap:4px}.studio-mini-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:3px 7px;font-size:.72rem;font-weight:600;font-family:inherit;border-radius:var(--ta-radius-sm);border:1px solid var(--ta-border-strong);background:var(--ta-surface-elevated);color:var(--ta-text);cursor:pointer;transition:background .12s ease,border-color .12s ease}.studio-mini-btn:hover:not(:disabled){background:#323236;border-color:#52525b}.studio-mini-btn:disabled{opacity:.45;cursor:not-allowed}.studio-mini-btn-accent{border-color:var(--ta-accent-border);background:var(--ta-accent-soft);color:var(--ta-accent-hover)}.studio-mini-btn-danger{border-color:var(--ta-danger-border);background:var(--ta-danger-soft);color:#fda4af}.studio-twist-box{border:1px solid var(--ta-accent-border);background:var(--ta-accent-soft);border-radius:var(--ta-radius-md);padding:10px;display:flex;flex-direction:column;gap:6px}.studio-twist-warning{display:inline-flex;align-items:center;gap:6px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--ta-accent-hover)}.studio-toast{position:absolute;bottom:16px;right:16px;background:var(--ta-surface-elevated);border:1px solid var(--ta-accent-border);color:var(--ta-text);padding:9px 14px;border-radius:var(--ta-radius-md);font-size:.8rem;box-shadow:0 10px 28px #0000008c;z-index:40}.studio-dialog{background:var(--ta-surface);color:var(--ta-text);border:1px solid var(--ta-border-strong);border-radius:var(--ta-radius-lg);padding:18px;width:min(560px,92vw);box-shadow:0 16px 40px #000000b3}.studio-dialog::backdrop{background:#000000b8}.studio-dialog-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}.studio-dialog-header h2{margin:0;font-size:1rem;font-weight:700;display:inline-flex;align-items:center;gap:8px}.studio-error-list{margin:8px 0 0;padding-left:18px;color:#fda4af;font-size:.8rem}.live-dirty-text{margin:0;font-size:.75rem;color:#fde68a;line-height:1.45;flex:1;min-width:220px}.live-dirty-text strong{color:#fcd34d}.live-card-desc{margin:0;font-size:.75rem;color:#a1a1aa}.live-runtime-actions{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}.live-contract-row{display:flex;flex-direction:column;gap:.5rem;padding:.625rem .75rem;border-radius:.375rem;border:1px solid #27272a;background:#09090b99}.live-contract-head{display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap}.live-contract-info{font-size:.8rem;color:#f4f4f5}.live-contract-meta{font-size:.75rem;color:#a1a1aa}.studio-live-panel{max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:14px}.studio-live-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}.studio-player-list{display:flex;flex-wrap:wrap;gap:8px 14px}.studio-live-contract-row{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:var(--ta-radius-md);border:1px solid var(--ta-border);background:var(--ta-surface)}.studio-live-contract-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.studio-muted-text{margin:0;font-size:.8rem;color:var(--ta-text-muted)}@media(max-width:1120px){.studio-layout{grid-template-columns:270px minmax(0,1fr);grid-template-rows:var(--ta-topbar-height) minmax(0,1fr) auto}.studio-layout.studio-layout-fullpage{grid-template-columns:minmax(0,1fr);grid-template-rows:var(--ta-topbar-height) minmax(0,1fr)}.studio-inspector{grid-column:1 / -1;border-left:none;border-top:1px solid var(--ta-border);max-height:40vh}}';
var ro = { exports: {} }, Xn = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tb;
function Pg() {
  if (tb) return Xn;
  tb = 1;
  var c = Symbol.for("react.transitional.element"), f = Symbol.for("react.fragment");
  function d(r, v, j) {
    var M = null;
    if (j !== void 0 && (M = "" + j), v.key !== void 0 && (M = "" + v.key), "key" in v) {
      j = {};
      for (var E in v)
        E !== "key" && (j[E] = v[E]);
    } else j = v;
    return v = j.ref, {
      $$typeof: c,
      type: r,
      key: M,
      ref: v !== void 0 ? v : null,
      props: j
    };
  }
  return Xn.Fragment = f, Xn.jsx = d, Xn.jsxs = d, Xn;
}
var eb;
function tp() {
  return eb || (eb = 1, ro.exports = Pg()), ro.exports;
}
var o = tp();
const ep = {
  parchment: "Parchment Scroll (Fantasy)",
  "brass-alchemy": "Brass Alchemy (Fantasy)",
  "arcane-stone": "Arcane Stone (Fantasy)",
  "obsidian-vault": "Obsidian Vault (Fantasy)",
  "tavern-wood": "Tavern Wood (Fantasy)",
  specimen: "Anatomical Specimen (Fantasy)",
  wanted: "Wanted Poster (Fantasy)",
  blueprint: "Alchemical Blueprint (Fantasy)",
  bestiary: "Monster Bestiary (Fantasy)",
  tablet: "Carved Stone Tablet (Fantasy)",
  pamphlet: "Broadsheet Pamphlet (Fantasy)",
  ledger: "Merchant Ledger (Fantasy)",
  "cyber-crt": "Cyber CRT Terminal (Sci-Fi)",
  "rusted-boiler": "Rusted Boiler / Metal (Sci-Fi)",
  phone: "Mobile Comms / Phone (Sci-Fi)",
  netlog: "Net Breach Log (Sci-Fi)",
  holoboard: "Holo Display (Sci-Fi)",
  memo: "Corporate Memo (Sci-Fi)",
  laptop: "Workstation OS (Sci-Fi)",
  cctv: "CCTV Feed (Sci-Fi)",
  datashard: "Encrypted Datashard (Sci-Fi)",
  contract: "Fixer Contract (Sci-Fi)",
  pass: "Security Pass (Sci-Fi)",
  medical: "Med-Bay Biometric (Sci-Fi)",
  evidence: "Archival Evidence Dossier (Universal)",
  "espionage-microfiche": "Espionage Microfiche (Universal)",
  receipt: "Thermal Receipt (Universal)",
  newspaper: "Broadsheet Newspaper (Universal)",
  polaroid: "Instant Polaroid (Universal)",
  postcard: "Vintage Postcard (Universal)",
  telegram: "Telegraph Dispatch (Universal)"
};
function ap({
  board: c,
  previewRole: f,
  selectedContractId: d,
  onSelectContract: r,
  onClaimContract: v,
  onUpdateStatus: j,
  onRevealTwist: M
}) {
  const [E, b] = tt.useState({}), R = f === "GM";
  function O(V) {
    E[V.id] || (b((D) => ({ ...D, [V.id]: !0 })), window.setTimeout(() => {
      v(V.id), b((D) => {
        const w = { ...D };
        return delete w[V.id], w;
      });
    }, 520));
  }
  const p = Na(c.theme), B = go(c.customCssVars);
  return /* @__PURE__ */ o.jsxs(
    "section",
    {
      className: "bf-theme-root bf-board-surface",
      "data-artifact-theme": p,
      style: B,
      "aria-label": "Job Board Preview",
      children: [
        /* @__PURE__ */ o.jsxs("header", { className: "bf-board-header", children: [
          /* @__PURE__ */ o.jsxs("div", { children: [
            /* @__PURE__ */ o.jsx("h2", { className: "bf-board-title", children: c.title }),
            c.subtitle && /* @__PURE__ */ o.jsx("p", { className: "bf-board-subtitle", children: c.subtitle })
          ] }),
          /* @__PURE__ */ o.jsxs("span", { className: "bf-origin-badge", children: [
            R ? "GM Preview" : "Player Preview",
            " · ",
            c.activeContracts.length,
            " notices"
          ] })
        ] }),
        c.activeContracts.length === 0 ? /* @__PURE__ */ o.jsx("p", { className: "bf-board-subtitle", children: "No contracts posted yet. Use “Add Contract” or “Roll Random Contract” in the sidebar." }) : /* @__PURE__ */ o.jsx("div", { className: "bf-cards-grid", children: c.activeContracts.map((V) => {
          var I, wt, Yt, ct, Tt;
          const D = !R && c.settings.showTwistsToGMOnly ? Fn(V) : V, w = {
            "--bf-tilt": `${D.visual.rotationDeg}deg`
          }, F = d === D.id;
          return D.status === "CLAIMED" ? /* @__PURE__ */ o.jsxs(
            "article",
            {
              className: "bf-card-stub",
              style: {
                ...w,
                outline: F ? "2px solid #3b82f6" : void 0
              },
              onClick: () => r(D.id),
              children: [
                /* @__PURE__ */ o.jsx("span", { className: "bf-pin", "data-pin": D.visual.pinStyle }),
                /* @__PURE__ */ o.jsx("div", { className: "bf-card-faction", children: D.faction }),
                /* @__PURE__ */ o.jsx("h3", { className: "bf-card-title", children: D.title }),
                /* @__PURE__ */ o.jsx("div", { className: "bf-stub-badge", children: p === "cyber-crt" ? `[CLAIMED // ${((I = D.claimedBy) == null ? void 0 : I.characterName) ?? "RUNNER"}]` : `ACCEPTED by ${((wt = D.claimedBy) == null ? void 0 : wt.characterName) ?? "Party"}` }),
                R && /* @__PURE__ */ o.jsxs("div", { className: "bf-gm-bar", children: [
                  /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "bf-gm-chip",
                      onClick: (q) => {
                        q.stopPropagation(), j(D.id, "OPEN");
                      },
                      children: "Reset Stub"
                    }
                  ),
                  /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "bf-gm-chip",
                      onClick: (q) => {
                        q.stopPropagation(), j(D.id, "EXPIRED");
                      },
                      children: "Mark Expired"
                    }
                  )
                ] })
              ]
            },
            D.id
          ) : /* @__PURE__ */ o.jsxs(
            "article",
            {
              className: `bf-card ${E[D.id] ? "bf-is-tearing" : ""} ${D.status === "EXPIRED" ? "bf-is-expired" : ""}`,
              style: {
                ...w,
                outline: F ? "2px solid #3b82f6" : void 0
              },
              onClick: () => r(D.id),
              children: [
                /* @__PURE__ */ o.jsx("span", { className: "bf-pin", "data-pin": D.visual.pinStyle }),
                D.visual.stampStyle && D.visual.stampStyle !== "none" && /* @__PURE__ */ o.jsx(
                  "span",
                  {
                    className: "bf-stamp-overlay",
                    style: {
                      left: `${((Yt = D.visual.stampPosition) == null ? void 0 : Yt.x) ?? 72}%`,
                      top: `${((ct = D.visual.stampPosition) == null ? void 0 : ct.y) ?? 14}%`,
                      transform: `translate(-50%, -50%) rotate(${((Tt = D.visual.stampPosition) == null ? void 0 : Tt.rotationDeg) ?? -12}deg)`
                    },
                    children: D.visual.stampStyle
                  }
                ),
                /* @__PURE__ */ o.jsxs("div", { className: "bf-card-top", children: [
                  /* @__PURE__ */ o.jsx("span", { className: "bf-card-faction", children: D.faction }),
                  /* @__PURE__ */ o.jsx("span", { className: `bf-risk-badge bf-risk-${D.riskLevel}`, children: D.riskLevel })
                ] }),
                /* @__PURE__ */ o.jsx("h3", { className: "bf-card-title", children: D.title }),
                /* @__PURE__ */ o.jsx("p", { className: "bf-card-summary", children: D.summary }),
                /* @__PURE__ */ o.jsxs("div", { className: "bf-meta-row", children: [
                  /* @__PURE__ */ o.jsxs("span", { children: [
                    /* @__PURE__ */ o.jsx("strong", { children: "Location:" }),
                    " ",
                    D.location
                  ] }),
                  /* @__PURE__ */ o.jsxs("span", { children: [
                    /* @__PURE__ */ o.jsx("strong", { children: "Payout:" }),
                    " ",
                    D.payout
                  ] }),
                  D.timeLimit && /* @__PURE__ */ o.jsxs("span", { children: [
                    /* @__PURE__ */ o.jsx("strong", { children: "Deadline:" }),
                    " ",
                    D.timeLimit
                  ] })
                ] }),
                D.objectives.length > 0 && /* @__PURE__ */ o.jsx("ul", { className: "bf-objectives-list", children: D.objectives.map((q) => /* @__PURE__ */ o.jsxs(
                  "li",
                  {
                    className: `bf-objective-item ${q.completed ? "bf-completed" : ""} ${q.isTwistObjective ? "bf-twist-obj" : ""}`,
                    children: [
                      /* @__PURE__ */ o.jsx("span", { children: q.completed ? "☑" : "☐" }),
                      /* @__PURE__ */ o.jsxs("span", { children: [
                        q.isTwistObjective ? "[TWIST] " : "",
                        q.text
                      ] })
                    ]
                  },
                  q.id
                )) }),
                D.gmTwist.trim().length > 0 && (R || D.twistRevealed) && /* @__PURE__ */ o.jsxs("div", { className: "bf-twist-banner", children: [
                  /* @__PURE__ */ o.jsx("span", { className: "bf-twist-label", children: D.twistRevealed ? "Revealed Complication" : "GM Twist (Hidden from Players)" }),
                  D.gmTwist
                ] }),
                D.status === "OPEN" ? /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "bf-action-btn",
                    disabled: !c.settings.allowPlayerClaims && !R,
                    onClick: (q) => {
                      q.stopPropagation(), O(D);
                    },
                    children: p === "cyber-crt" ? "ACCEPT // DOWNLOAD GIG" : "Accept / Tear Off Contract"
                  }
                ) : /* @__PURE__ */ o.jsx("div", { className: "bf-stub-badge", children: "EXPIRED" }),
                R && /* @__PURE__ */ o.jsxs("div", { className: "bf-gm-bar", children: [
                  /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "bf-gm-chip",
                      onClick: (q) => {
                        q.stopPropagation(), j(
                          D.id,
                          D.status === "EXPIRED" ? "OPEN" : "EXPIRED"
                        );
                      },
                      children: D.status === "EXPIRED" ? "Reopen" : "Expire"
                    }
                  ),
                  D.gmTwist.trim().length > 0 && !D.twistRevealed && /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "bf-gm-chip",
                      onClick: (q) => {
                        q.stopPropagation(), M(D.id);
                      },
                      children: "Reveal Twist"
                    }
                  )
                ] })
              ]
            },
            D.id
          );
        }) })
      ]
    }
  );
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lp = (c) => c.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ip = (c) => c.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (f, d, r) => r ? r.toUpperCase() : d.toLowerCase()
), ab = (c) => {
  const f = ip(c);
  return f.charAt(0).toUpperCase() + f.slice(1);
}, jb = (...c) => c.filter((f, d, r) => !!f && f.trim() !== "" && r.indexOf(f) === d).join(" ").trim(), np = (c) => {
  for (const f in c)
    if (f.startsWith("aria-") || f === "role" || f === "title")
      return !0;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var up = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cp = tt.forwardRef(
  ({
    color: c = "currentColor",
    size: f = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: r,
    className: v = "",
    children: j,
    iconNode: M,
    ...E
  }, b) => tt.createElement(
    "svg",
    {
      ref: b,
      ...up,
      width: f,
      height: f,
      stroke: c,
      strokeWidth: r ? Number(d) * 24 / Number(f) : d,
      className: jb("lucide", v),
      ...!j && !np(E) && { "aria-hidden": "true" },
      ...E
    },
    [
      ...M.map(([R, O]) => tt.createElement(R, O)),
      ...Array.isArray(j) ? j : [j]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qt = (c, f) => {
  const d = tt.forwardRef(
    ({ className: r, ...v }, j) => tt.createElement(cp, {
      ref: j,
      iconNode: f,
      className: jb(
        `lucide-${lp(ab(c))}`,
        `lucide-${c}`,
        r
      ),
      ...v
    })
  );
  return d.displayName = ab(c), d;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sp = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
], rp = qt("arrow-left", sp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const op = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], fp = qt("chevron-down", op);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dp = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], mp = qt("chevron-up", dp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hp = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], bp = qt("copy", hp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vp = [
  ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2", key: "6agr2n" }],
  [
    "path",
    { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6", key: "1o487t" }
  ],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "M10 14h.01", key: "ssrbsk" }],
  ["path", { d: "M15 6h.01", key: "cblpky" }],
  ["path", { d: "M18 9h.01", key: "2061c0" }]
], zb = qt("dices", vp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gp = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
], pp = qt("download", gp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yp = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], xp = qt("eye-off", yp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sp = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], lb = qt("eye", Sp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tp = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
], ib = qt("layout-grid", Tp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cp = [
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
  ["path", { d: "M13 6h8", key: "15sg57" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 18h8", key: "oe0vm4" }]
], oo = qt("list-checks", Cp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ep = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
], Np = qt("palette", Ep);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Op = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], Ap = qt("pencil", Op);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jp = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Vi = qt("plus", jp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zp = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], nb = qt("radio", zp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _p = [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
], Rp = qt("redo-2", _p);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mp = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ub = qt("refresh-cw", Mp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wp = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Dp = qt("rotate-ccw", wp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Up = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
], cb = qt("save", Up);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bp = [
  ["path", { d: "M15 12h-5", key: "r7krc0" }],
  ["path", { d: "M15 8h-5", key: "1khuty" }],
  ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
  [
    "path",
    {
      d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
      key: "1ph1d7"
    }
  ]
], Hp = qt("scroll-text", Bp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gp = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], Lp = qt("sparkles", Gp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qp = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], _b = qt("trash-2", qp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yp = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], ho = qt("triangle-alert", Yp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vp = [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
], kp = qt("undo-2", Vp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qp = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
], Oc = qt("upload", Qp);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xp = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Rb = qt("x", Xp);
function Zp({
  contract: c,
  onChange: f,
  onDelete: d,
  onRollRandom: r
}) {
  if (!c)
    return /* @__PURE__ */ o.jsxs("div", { className: "studio-section", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "Contract Editor" }),
      /* @__PURE__ */ o.jsx("p", { style: { margin: 0, fontSize: "0.82rem", color: "var(--ta-text-muted)" }, children: "Select a contract card on the board or in the sidebar to edit its details, objectives, visuals, and hidden GM twist." }),
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "studio-btn studio-btn-primary", onClick: r, children: [
        /* @__PURE__ */ o.jsx(zb, { size: 14, "aria-hidden": "true" }),
        "Roll Random Contract"
      ] })
    ] });
  function v(b) {
    f({ ...c, ...b });
  }
  function j(b, R) {
    const O = c.objectives.map(
      (p, B) => B === b ? { ...p, ...R } : p
    );
    v({ objectives: O });
  }
  function M(b = !1) {
    const R = {
      id: `obj-${Date.now()}-${c.objectives.length + 1}`,
      text: b ? "New hidden twist objective" : "New objective",
      completed: !1,
      ...b ? { isTwistObjective: !0 } : {}
    };
    v({ objectives: [...c.objectives, R] });
  }
  function E(b) {
    v({
      objectives: c.objectives.filter((R, O) => O !== b)
    });
  }
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "studio-section", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "studio-row", style: { justifyContent: "space-between" }, children: [
        /* @__PURE__ */ o.jsx("h2", { children: "Contract Editor" }),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-danger",
            style: { flex: "0 0 auto" },
            onClick: () => d(c.id),
            children: [
              /* @__PURE__ */ o.jsx(_b, { size: 13, "aria-hidden": "true" }),
              "Delete"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
        /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-title", children: "Title" }),
        /* @__PURE__ */ o.jsx(
          "input",
          {
            id: "bf-c-title",
            className: "studio-input",
            value: c.title,
            onChange: (b) => v({ title: b.target.value })
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-row", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-faction", children: "Faction / Patron" }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              id: "bf-c-faction",
              className: "studio-input",
              value: c.faction,
              onChange: (b) => v({ faction: b.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-risk", children: "Risk Level" }),
          /* @__PURE__ */ o.jsx(
            "select",
            {
              id: "bf-c-risk",
              className: "studio-select",
              value: c.riskLevel,
              onChange: (b) => v({ riskLevel: b.target.value }),
              children: fb.map((b) => /* @__PURE__ */ o.jsx("option", { value: b, children: b }, b))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
        /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-summary", children: "Summary" }),
        /* @__PURE__ */ o.jsx(
          "textarea",
          {
            id: "bf-c-summary",
            className: "studio-textarea",
            value: c.summary,
            onChange: (b) => v({ summary: b.target.value })
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-row", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-location", children: "Location" }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              id: "bf-c-location",
              className: "studio-input",
              value: c.location,
              onChange: (b) => v({ location: b.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-payout", children: "Payout" }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              id: "bf-c-payout",
              className: "studio-input",
              value: c.payout,
              onChange: (b) => v({ payout: b.target.value })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-row", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-time", children: "Time Limit (Optional)" }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              id: "bf-c-time",
              className: "studio-input",
              placeholder: "e.g. 3 Days or 23:59 UTC",
              value: c.timeLimit ?? "",
              onChange: (b) => v({ timeLimit: b.target.value || void 0 })
            }
          )
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-status", children: "Board Status" }),
          /* @__PURE__ */ o.jsx(
            "select",
            {
              id: "bf-c-status",
              className: "studio-select",
              value: c.status,
              onChange: (b) => v({ status: b.target.value }),
              children: db.map((b) => /* @__PURE__ */ o.jsx("option", { value: b, children: b }, b))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
        /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-qstatus", children: "Quest Tracker Status" }),
        /* @__PURE__ */ o.jsx(
          "select",
          {
            id: "bf-c-qstatus",
            className: "studio-select",
            value: c.questStatus,
            onChange: (b) => v({ questStatus: b.target.value }),
            children: mb.map((b) => /* @__PURE__ */ o.jsx("option", { value: b, children: b }, b))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "studio-section", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "studio-row", style: { justifyContent: "space-between" }, children: [
        /* @__PURE__ */ o.jsxs("h2", { children: [
          "Objectives (",
          c.objectives.length,
          ")"
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "studio-mini-actions", style: { flex: "0 0 auto" }, children: [
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "studio-mini-btn",
              onClick: () => M(!1),
              children: [
                /* @__PURE__ */ o.jsx(Vi, { size: 12, "aria-hidden": "true" }),
                "Objective"
              ]
            }
          ),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "studio-mini-btn studio-mini-btn-accent",
              onClick: () => M(!0),
              children: [
                /* @__PURE__ */ o.jsx(Lp, { size: 12, "aria-hidden": "true" }),
                "Twist Obj"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "studio-list", children: c.objectives.map((b, R) => /* @__PURE__ */ o.jsxs(
        "div",
        {
          style: { display: "flex", flexDirection: "column", gap: "5px" },
          children: [
            /* @__PURE__ */ o.jsxs("div", { className: "studio-row", children: [
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  className: "studio-input",
                  value: b.text,
                  onChange: (O) => j(R, { text: O.target.value })
                }
              ),
              /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: "studio-mini-btn studio-mini-btn-danger",
                  style: { flex: "0 0 auto" },
                  onClick: () => E(R),
                  "aria-label": "Remove objective",
                  title: "Remove objective",
                  children: /* @__PURE__ */ o.jsx(Rb, { size: 13, "aria-hidden": "true" })
                }
              )
            ] }),
            /* @__PURE__ */ o.jsxs("div", { className: "studio-row", style: { fontSize: "0.75rem" }, children: [
              /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
                /* @__PURE__ */ o.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: b.completed,
                    onChange: (O) => j(R, { completed: O.target.checked })
                  }
                ),
                "Done"
              ] }),
              /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
                /* @__PURE__ */ o.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: b.isTwistObjective === !0,
                    onChange: (O) => j(R, {
                      isTwistObjective: O.target.checked || void 0
                    })
                  }
                ),
                "Hidden Twist Objective"
              ] })
            ] })
          ]
        },
        b.id
      )) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "studio-twist-box", children: [
      /* @__PURE__ */ o.jsxs("span", { className: "studio-twist-warning", children: [
        /* @__PURE__ */ o.jsx(ho, { size: 13, "aria-hidden": "true" }),
        "GM Twist (Hidden from Players until Revealed)"
      ] }),
      /* @__PURE__ */ o.jsx(
        "textarea",
        {
          className: "studio-textarea",
          placeholder: "Hidden betrayal, ambush, or secret complication...",
          value: c.gmTwist,
          onChange: (b) => v({ gmTwist: b.target.value })
        }
      ),
      /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "checkbox",
            checked: c.twistRevealed,
            onChange: (b) => v({ twistRevealed: b.target.checked })
          }
        ),
        "Twist Revealed"
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "studio-section", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "Card Visuals" }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-row", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-pin", children: "Pin / Fastener" }),
          /* @__PURE__ */ o.jsx(
            "select",
            {
              id: "bf-c-pin",
              className: "studio-select",
              value: c.visual.pinStyle,
              onChange: (b) => v({
                visual: {
                  ...c.visual,
                  pinStyle: b.target.value
                }
              }),
              children: hb.map((b) => /* @__PURE__ */ o.jsx("option", { value: b, children: b }, b))
            }
          )
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-c-stamp", children: "Stamp" }),
          /* @__PURE__ */ o.jsx(
            "select",
            {
              id: "bf-c-stamp",
              className: "studio-select",
              value: c.visual.stampStyle ?? "none",
              onChange: (b) => v({
                visual: {
                  ...c.visual,
                  stampStyle: b.target.value
                }
              }),
              children: bb.map((b) => /* @__PURE__ */ o.jsx("option", { value: b, children: b }, b))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
        /* @__PURE__ */ o.jsxs("label", { htmlFor: "bf-c-tilt", children: [
          "Tilt Angle (",
          c.visual.rotationDeg.toFixed(1),
          "°)"
        ] }),
        /* @__PURE__ */ o.jsx(
          "input",
          {
            id: "bf-c-tilt",
            type: "range",
            min: -6,
            max: 6,
            step: 0.2,
            value: c.visual.rotationDeg,
            onChange: (b) => v({
              visual: {
                ...c.visual,
                rotationDeg: Number(b.target.value)
              }
            })
          }
        )
      ] })
    ] })
  ] });
}
function Kp({
  boards: c,
  activeTheme: f,
  customCssVars: d,
  previewRole: r,
  onToggleObjective: v,
  onUpdateQuestStatus: j,
  onRevealTwist: M
}) {
  const E = r === "GM", b = Cb(c), R = b.filter((D) => D.contract.questStatus === "ACTIVE"), O = b.filter((D) => D.contract.questStatus !== "ACTIVE");
  function p(D) {
    var F;
    const w = E ? D.contract : Fn(D.contract);
    return /* @__PURE__ */ o.jsxs("article", { className: "bf-tracker-card", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "bf-card-top", children: [
        /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }, children: [
          /* @__PURE__ */ o.jsx("span", { className: "bf-origin-badge", children: D.boardTitle }),
          /* @__PURE__ */ o.jsx("span", { className: "bf-card-faction", children: w.faction })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: `bf-quest-stamp bf-quest-${w.questStatus}`, children: w.questStatus })
      ] }),
      /* @__PURE__ */ o.jsx("h3", { className: "bf-card-title", children: w.title }),
      /* @__PURE__ */ o.jsxs("div", { className: "bf-meta-row", children: [
        /* @__PURE__ */ o.jsxs("span", { children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Claimed By:" }),
          " ",
          ((F = w.claimedBy) == null ? void 0 : F.characterName) ?? "Party"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Payout:" }),
          " ",
          w.payout
        ] }),
        w.timeLimit && /* @__PURE__ */ o.jsxs("span", { children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Time Limit:" }),
          " ",
          w.timeLimit
        ] })
      ] }),
      /* @__PURE__ */ o.jsx("ul", { className: "bf-objectives-list", children: w.objectives.map((I) => /* @__PURE__ */ o.jsx(
        "li",
        {
          className: `bf-objective-item ${I.completed ? "bf-completed" : ""} ${I.isTwistObjective ? "bf-twist-obj" : ""}`,
          children: /* @__PURE__ */ o.jsxs("label", { style: { display: "flex", gap: "8px", cursor: "pointer" }, children: [
            /* @__PURE__ */ o.jsx(
              "input",
              {
                type: "checkbox",
                checked: I.completed,
                onChange: () => v(D.boardId, w.id, I.id)
              }
            ),
            /* @__PURE__ */ o.jsxs("span", { children: [
              I.isTwistObjective ? "[TWIST] " : "",
              I.text
            ] })
          ] })
        },
        I.id
      )) }),
      w.gmTwist.trim().length > 0 && (E || w.twistRevealed) && /* @__PURE__ */ o.jsxs("div", { className: "bf-twist-banner", children: [
        /* @__PURE__ */ o.jsx("span", { className: "bf-twist-label", children: w.twistRevealed ? "Revealed Complication" : "GM Twist (Hidden from Players)" }),
        w.gmTwist
      ] }),
      E && /* @__PURE__ */ o.jsxs("div", { className: "bf-gm-bar", children: [
        w.gmTwist.trim().length > 0 && !w.twistRevealed && /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "bf-gm-chip",
            onClick: () => M(D.boardId, w.id),
            children: "Reveal Twist"
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "bf-gm-chip",
            onClick: () => j(D.boardId, w.id, "ACTIVE"),
            children: "Active"
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "bf-gm-chip",
            onClick: () => j(D.boardId, w.id, "COMPLETED"),
            children: "Complete & Stamp"
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "bf-gm-chip",
            onClick: () => j(D.boardId, w.id, "FAILED"),
            children: "Mark Failed"
          }
        )
      ] })
    ] }, `${D.boardId}::${w.id}`);
  }
  const B = Na(f), V = go(d);
  return /* @__PURE__ */ o.jsxs(
    "section",
    {
      className: "bf-theme-root bf-tracker-shell",
      "data-artifact-theme": B,
      style: V,
      "aria-label": "Global Quest Tracker Preview",
      children: [
        /* @__PURE__ */ o.jsx("header", { className: "bf-board-header", children: /* @__PURE__ */ o.jsxs("div", { children: [
          /* @__PURE__ */ o.jsx("h2", { className: "bf-board-title", children: "Active Quest Log" }),
          /* @__PURE__ */ o.jsxs("p", { className: "bf-board-subtitle", children: [
            "Global party tracker across all saved boards (",
            R.length,
            " active,",
            " ",
            O.length,
            " archived)"
          ] })
        ] }) }),
        R.length === 0 ? /* @__PURE__ */ o.jsx("p", { className: "bf-board-subtitle", children: "No active quests yet. Switch to Board View and click “Accept / Tear Off Contract” on any open card to test the Quest Tracker." }) : /* @__PURE__ */ o.jsx("div", { className: "bf-tracker-list", children: R.map(p) }),
        O.length > 0 && /* @__PURE__ */ o.jsxs("details", { className: "bf-archive-details", children: [
          /* @__PURE__ */ o.jsxs("summary", { children: [
            "Completed / Failed Archive (",
            O.length,
            ")"
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "bf-tracker-list", children: O.map(p) })
        ] })
      ]
    }
  );
}
function sb({
  board: c,
  onChange: f,
  hideThemeSelect: d = !1
}) {
  return /* @__PURE__ */ o.jsxs("section", { className: "studio-section", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Board Settings" }),
    /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
      /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-b-title", children: "Board Title" }),
      /* @__PURE__ */ o.jsx(
        "input",
        {
          id: "bf-b-title",
          className: "studio-input",
          value: c.title,
          onChange: (r) => f((v) => ({ ...v, title: r.target.value }))
        }
      )
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
      /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-b-sub", children: "Subtitle" }),
      /* @__PURE__ */ o.jsx(
        "input",
        {
          id: "bf-b-sub",
          className: "studio-input",
          value: c.subtitle,
          onChange: (r) => f((v) => ({ ...v, subtitle: r.target.value }))
        }
      )
    ] }),
    !d && /* @__PURE__ */ o.jsxs("div", { className: "studio-field", children: [
      /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-b-theme", children: "Theme" }),
      /* @__PURE__ */ o.jsx(
        "select",
        {
          id: "bf-b-theme",
          className: "studio-select",
          value: Na(c.theme),
          onChange: (r) => f((v) => ({
            ...v,
            theme: r.target.value
          })),
          children: ob.map((r) => /* @__PURE__ */ o.jsx("option", { value: r, children: ep[r] ?? r }, r))
        }
      )
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
      /* @__PURE__ */ o.jsx(
        "input",
        {
          type: "checkbox",
          checked: c.settings.allowPlayerClaims,
          onChange: (r) => f((v) => ({
            ...v,
            settings: { ...v.settings, allowPlayerClaims: r.target.checked }
          }))
        }
      ),
      "Allow Player Claims"
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
      /* @__PURE__ */ o.jsx(
        "input",
        {
          type: "checkbox",
          checked: c.settings.showTwistsToGMOnly,
          onChange: (r) => f((v) => ({
            ...v,
            settings: {
              ...v.settings,
              showTwistsToGMOnly: r.target.checked
            }
          }))
        }
      ),
      "Hide GM Twists from Players"
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
      /* @__PURE__ */ o.jsx(
        "input",
        {
          type: "checkbox",
          checked: c.settings.autoTrackOnClaim,
          onChange: (r) => f((v) => ({
            ...v,
            settings: { ...v.settings, autoTrackOnClaim: r.target.checked }
          }))
        }
      ),
      "Auto-Track Claimed Contracts"
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
      /* @__PURE__ */ o.jsx(
        "input",
        {
          type: "checkbox",
          checked: c.settings.allowPartyObjectiveChecks,
          onChange: (r) => f((v) => ({
            ...v,
            settings: {
              ...v.settings,
              allowPartyObjectiveChecks: r.target.checked
            }
          }))
        }
      ),
      "Allow Full-Party Objective Checks"
    ] })
  ] });
}
function Jp({
  contracts: c,
  selectedContractId: f,
  onSelectContract: d,
  onAddEmpty: r,
  onRollRandom: v,
  onMoveContract: j
}) {
  return /* @__PURE__ */ o.jsxs("section", { className: "studio-section", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "studio-row", style: { justifyContent: "space-between" }, children: [
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Contracts (",
        c.length,
        ")"
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-mini-actions", style: { flex: "0 0 auto" }, children: [
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-mini-btn",
            onClick: r,
            title: "Add blank contract",
            children: [
              /* @__PURE__ */ o.jsx(Vi, { size: 13, "aria-hidden": "true" }),
              "Blank"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-mini-btn studio-mini-btn-accent",
            onClick: v,
            title: "Roll random contract",
            children: [
              /* @__PURE__ */ o.jsx(zb, { size: 13, "aria-hidden": "true" }),
              "Roll"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "studio-list", children: c.map((M, E) => /* @__PURE__ */ o.jsxs(
      "div",
      {
        className: `studio-list-item ${M.id === f ? "is-selected" : ""}`,
        onClick: () => d(M.id),
        children: [
          /* @__PURE__ */ o.jsxs("span", { className: "studio-list-item-title", children: [
            M.title,
            " ",
            /* @__PURE__ */ o.jsxs("small", { style: { opacity: 0.65 }, children: [
              "(",
              M.status,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "studio-mini-actions", children: [
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "studio-mini-btn",
                disabled: E === 0,
                onClick: (b) => {
                  b.stopPropagation(), j(E, -1);
                },
                "aria-label": "Move up",
                title: "Move up",
                children: /* @__PURE__ */ o.jsx(mp, { size: 13, "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                className: "studio-mini-btn",
                disabled: E === c.length - 1,
                onClick: (b) => {
                  b.stopPropagation(), j(E, 1);
                },
                "aria-label": "Move down",
                title: "Move down",
                children: /* @__PURE__ */ o.jsx(fp, { size: 13, "aria-hidden": "true" })
              }
            )
          ] })
        ]
      },
      M.id
    )) })
  ] });
}
function $p({
  open: c,
  onClose: f,
  onImport: d
}) {
  const r = tt.useRef(null), [v, j] = tt.useState(""), [M, E] = tt.useState([]);
  tt.useEffect(() => {
    const O = r.current;
    O && (c ? (j(""), E([]), O.open || O.showModal()) : O.open && O.close());
  }, [c]), tt.useEffect(() => {
    if (!c) return;
    const O = (p) => {
      p.key === "Escape" && (p.preventDefault(), p.stopPropagation(), f());
    };
    return window.addEventListener("keydown", O, !0), () => window.removeEventListener("keydown", O, !0);
  }, [c, f]);
  async function b(O) {
    var V;
    const p = (V = O.target.files) == null ? void 0 : V[0];
    if (!p) return;
    const B = await p.text();
    j(B), E([]);
  }
  function R() {
    const O = Dg(v);
    if (!O.ok) {
      E(O.errors);
      return;
    }
    d(O.value), f();
  }
  return /* @__PURE__ */ o.jsxs(
    "dialog",
    {
      ref: r,
      className: "studio-dialog",
      "data-ta-esc-trap": "true",
      onCancel: (O) => {
        O.preventDefault(), f();
      },
      children: [
        /* @__PURE__ */ o.jsxs("div", { className: "studio-dialog-header", children: [
          /* @__PURE__ */ o.jsxs("h2", { children: [
            /* @__PURE__ */ o.jsx(Oc, { size: 16, "aria-hidden": "true" }),
            "Import Board JSON"
          ] }),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "studio-btn studio-btn-icon",
              onClick: f,
              "aria-label": "Close import dialog",
              title: "Close (Esc)",
              children: /* @__PURE__ */ o.jsx(Rb, { size: 15, "aria-hidden": "true" })
            }
          )
        ] }),
        /* @__PURE__ */ o.jsx("p", { style: { fontSize: "0.82rem", color: "var(--ta-text-muted)", marginTop: 0 }, children: "Load a `.json` file or paste exported Board Forge JSON below to import it into your library." }),
        /* @__PURE__ */ o.jsxs("div", { className: "studio-field", style: { marginBottom: "10px" }, children: [
          /* @__PURE__ */ o.jsx("label", { htmlFor: "bf-import-file", children: "JSON File (Optional)" }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              id: "bf-import-file",
              type: "file",
              accept: ".json,application/json",
              className: "studio-input",
              onChange: (O) => void b(O)
            }
          )
        ] }),
        /* @__PURE__ */ o.jsx(
          "textarea",
          {
            className: "studio-textarea",
            style: { minHeight: "180px", fontFamily: "var(--ta-font-mono)" },
            value: v,
            onChange: (O) => j(O.target.value),
            placeholder: '{"title": "...", "theme": "tavern-wood", "activeContracts": [...]}'
          }
        ),
        M.length > 0 && /* @__PURE__ */ o.jsx("ul", { className: "studio-error-list", children: M.map((O, p) => /* @__PURE__ */ o.jsx("li", { children: O }, p)) }),
        /* @__PURE__ */ o.jsxs(
          "div",
          {
            className: "studio-row",
            style: { justifyContent: "flex-end", marginTop: "12px" },
            children: [
              /* @__PURE__ */ o.jsx(
                "button",
                {
                  type: "button",
                  className: "studio-btn",
                  style: { flex: "0 0 auto" },
                  onClick: f,
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ o.jsxs(
                "button",
                {
                  type: "button",
                  className: "studio-btn studio-btn-primary",
                  style: { flex: "0 0 auto" },
                  onClick: R,
                  children: [
                    /* @__PURE__ */ o.jsx(Oc, { size: 14, "aria-hidden": "true" }),
                    "Import Board"
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const Fp = 40;
function Ip(c) {
  const d = (typeof c.composedPath == "function" ? c.composedPath() : [])[0] ?? c.target;
  if (!d || typeof d != "object") return !1;
  const r = typeof d.tagName == "string" ? d.tagName.toUpperCase() : "";
  return !!(r === "INPUT" || r === "TEXTAREA" || r === "SELECT" || d.isContentEditable);
}
function Wp(c, f = Fp) {
  const [d, r] = tt.useState(() => ({
    past: [],
    present: typeof c == "function" ? c() : c,
    future: []
  })), v = tt.useCallback(
    (b, R) => {
      const O = (R == null ? void 0 : R.recordHistory) !== !1;
      r((p) => {
        const B = typeof b == "function" ? b(p.present) : b;
        if (Object.is(B, p.present))
          return p;
        if (!O)
          return { ...p, present: B };
        const V = [...p.past, p.present];
        return V.length > f && V.splice(0, V.length - f), {
          past: V,
          present: B,
          future: []
        };
      });
    },
    [f]
  ), j = tt.useCallback(() => {
    let b = !1;
    return r((R) => {
      if (R.past.length === 0) return R;
      b = !0;
      const O = R.past[R.past.length - 1], p = R.past.slice(0, -1), B = [R.present, ...R.future].slice(0, f);
      return {
        past: p,
        present: O,
        future: B
      };
    }), b;
  }, [f]), M = tt.useCallback(() => {
    let b = !1;
    return r((R) => {
      if (R.future.length === 0) return R;
      b = !0;
      const O = R.future[0], p = R.future.slice(1);
      return {
        past: [...R.past, R.present].slice(-f),
        present: O,
        future: p
      };
    }), b;
  }, [f]), E = tt.useCallback((b) => {
    r({
      past: [],
      present: b,
      future: []
    });
  }, []);
  return {
    state: d.present,
    setState: v,
    undo: j,
    redo: M,
    reset: E,
    canUndo: d.past.length > 0,
    canRedo: d.future.length > 0
  };
}
const De = "board-forge", In = "tabletop-artifacts-lib", fo = "board-forge", So = "boards", To = "activeBoardId", Co = "publicClaimChatCard", Ac = "__BoardForge_GM_Secrets__", Eo = "secrets", Mb = "Tabletop Artifacts", wb = "Board Forge";
function No() {
  const c = game.modules.get(In);
  return !(c != null && c.active) || !c.api ? null : c.api;
}
function Pp() {
  game.settings.register(De, So, {
    scope: "world",
    config: !1,
    type: Array,
    default: []
  }), game.settings.register(De, To, {
    scope: "world",
    config: !1,
    type: String,
    default: ""
  }), game.settings.register(De, Co, {
    name: "Post Public Claim Chat Card",
    hint: "When enabled, claiming a contract posts a public notice to chat in addition to the GM-only twist whisper.",
    scope: "world",
    config: !0,
    type: Boolean,
    default: !0
  });
}
function Me() {
  var f;
  const c = (f = game.users) == null ? void 0 : f.activeGM;
  return !!(c && game.user && c.id === game.user.id);
}
function bo() {
  var c;
  return !!((c = game.users) != null && c.activeGM);
}
function ty() {
  var d, r, v, j, M, E, b, R, O;
  const c = (v = (r = (d = game.user) == null ? void 0 : d.character) == null ? void 0 : r.name) == null ? void 0 : v.trim();
  if (c) return c;
  const f = (b = (E = (M = (j = canvas == null ? void 0 : canvas.tokens) == null ? void 0 : j.controlled) == null ? void 0 : M[0]) == null ? void 0 : E.name) == null ? void 0 : b.trim();
  return f || ((O = (R = game.user) == null ? void 0 : R.name) == null ? void 0 : O.trim()) || "Adventurer";
}
function ey() {
  var f;
  const c = No();
  return c != null && c.journals ? c.journals.findSecretJournal(Ac) : (f = game.journal) == null ? void 0 : f.find((d) => d.name === Ac);
}
async function ay() {
  var f;
  if (!((f = game.user) != null && f.isGM)) return null;
  const c = No();
  return c != null && c.journals ? c.journals.ensureSecretJournal({
    moduleId: De,
    folderName: wb,
    journalName: Ac,
    parentFolderName: Mb,
    defaultFlags: {
      [Eo]: {}
    }
  }) : null;
}
async function ly() {
  if (!Me()) return;
  const c = No();
  c != null && c.journals && await c.journals.migrateSecretJournalFolder({
    folderName: wb,
    journalName: Ac,
    parentFolderName: Mb
  });
}
function iy() {
  var d;
  if (!((d = game.user) != null && d.isGM)) return {};
  const c = ey();
  if (!c) return {};
  const f = c.getFlag(De, Eo);
  return f && typeof f == "object" ? f : {};
}
function ny() {
  const c = game.settings.get(De, So);
  if (!Array.isArray(c)) return [];
  const f = [];
  for (const d of c) {
    const r = po(d);
    r.ok && f.push(r.value);
  }
  return f;
}
function ne() {
  const c = game.settings.get(De, To);
  return c && c.trim().length > 0 ? c : null;
}
function Kt() {
  var d;
  const c = ny();
  if (!((d = game.user) != null && d.isGM))
    return c.map(Jn);
  const f = iy();
  return c.map((r) => Hg(r, f));
}
function $n() {
  const c = Kt();
  if (c.length === 0) return null;
  const f = ne();
  return c.find((d) => d.id === f) ?? c[0] ?? null;
}
async function qi(c, f) {
  var j;
  const d = {}, r = [];
  for (const M of c)
    Object.assign(d, Bg(M)), r.push(Jn(M));
  const v = await ay();
  return v && await v.setFlag(De, Eo, d), await game.settings.set(De, So, r), await game.settings.set(
    De,
    To,
    f ?? ((j = r[0]) == null ? void 0 : j.id) ?? ""
  ), r;
}
function vo() {
  return !!game.settings.get(De, Co);
}
async function uy(c) {
  var f;
  (f = game.user) != null && f.isGM && await game.settings.set(De, Co, c);
}
function cy(c) {
  const f = {};
  for (const d of jc) {
    const r = c[d];
    typeof r == "string" && r.trim().length > 0 && (f[d] = r.trim());
  }
  return f;
}
function Nc(c) {
  if (!c) return "{}";
  const f = {};
  for (const d of jc) {
    const r = c[d];
    typeof r == "string" && r.trim().length > 0 && (f[d] = r.trim());
  }
  return JSON.stringify(f);
}
function sy({
  activeThemeId: c,
  customCssVars: f,
  onSelectTheme: d,
  onChangeColorOverrides: r,
  onResetColorOverrides: v
}) {
  const j = tt.useRef(null), M = tt.useRef(null), E = tt.useRef(Nc(f)), b = tt.useRef(c), R = tt.useRef({
    activeThemeId: c,
    customCssVars: f,
    onSelectTheme: d,
    onChangeColorOverrides: r,
    onResetColorOverrides: v
  });
  return R.current = {
    activeThemeId: c,
    customCssVars: f,
    onSelectTheme: d,
    onChangeColorOverrides: r,
    onResetColorOverrides: v
  }, tt.useEffect(() => {
    var V, D;
    const O = j.current, p = (D = (V = game.modules.get(In)) == null ? void 0 : V.api) == null ? void 0 : D.design;
    if (!O || !p) return;
    const B = p.createThemePicker({
      activeThemeId: R.current.activeThemeId,
      storageKey: "bf-favorite-themes",
      showSearch: !0,
      showFavorites: !0,
      showColorOverrides: !0,
      customCssVars: R.current.customCssVars,
      onSelectTheme: (w) => {
        b.current = w, R.current.onSelectTheme(w);
      },
      onChangeColorOverrides: (w) => {
        const F = cy(w);
        E.current = Nc(F), R.current.onChangeColorOverrides(F);
      },
      onResetColorOverrides: () => {
        E.current = "{}", R.current.onResetColorOverrides();
      }
    });
    return M.current = B, b.current = R.current.activeThemeId, E.current = Nc(R.current.customCssVars), O.replaceChildren(B.element), () => {
      B.destroy(), M.current = null;
    };
  }, []), tt.useEffect(() => {
    const O = M.current;
    if (!O) return;
    const p = Nc(f), B = c !== b.current, V = p !== E.current;
    !B && !V || (b.current = c, E.current = p, O.update({
      activeThemeId: c,
      customCssVars: f
    }));
  }, [c, f]), /* @__PURE__ */ o.jsx("div", { ref: j });
}
function ry({
  disabled: c,
  onBroadcast: f,
  onCloseAll: d
}) {
  const r = tt.useRef(null), v = tt.useRef(null), j = tt.useRef({ disabled: c, onBroadcast: f, onCloseAll: d });
  return j.current = { disabled: c, onBroadcast: f, onCloseAll: d }, tt.useEffect(() => {
    var R, O;
    const M = r.current, E = (O = (R = game.modules.get(In)) == null ? void 0 : R.api) == null ? void 0 : O.live;
    if (!M || !E) return;
    const b = E.createBroadcastCard({
      broadcastAllLabel: "Push Board to All Players",
      broadcastSelectedLabel: (p) => `Push to Selected (${p})`,
      closeAllLabel: "Close Board for All Players",
      broadcastIcon: "send",
      disabled: j.current.disabled,
      onBroadcast: j.current.onBroadcast,
      onCloseAll: j.current.onCloseAll
    });
    return v.current = b, M.replaceChildren(b.element), () => {
      b.destroy(), v.current = null;
    };
  }, []), tt.useEffect(() => {
    var M;
    (M = v.current) == null || M.update({
      disabled: c,
      onBroadcast: f,
      onCloseAll: d
    });
  }, [c, f, d]), /* @__PURE__ */ o.jsx("div", { ref: r });
}
function oy({
  socket: c,
  subscribeWorldState: f
}) {
  const d = tt.useMemo(() => {
    var lt;
    const N = Kt(), H = ne(), J = H && N.some((At) => At.id === H) ? H : ((lt = N[0]) == null ? void 0 : lt.id) ?? null;
    return { boards: N, activeBoardId: J };
  }, []), {
    state: r,
    setState: v,
    undo: j,
    redo: M,
    reset: E,
    canUndo: b,
    canRedo: R
  } = Wp(d), { boards: O, activeBoardId: p } = r, [B, V] = tt.useState(
    () => {
      var H;
      const N = d.boards.find((J) => J.id === d.activeBoardId) ?? d.boards[0];
      return ((H = N == null ? void 0 : N.activeContracts[0]) == null ? void 0 : H.id) ?? null;
    }
  ), [D, w] = tt.useState("BOARD"), [F, I] = tt.useState("BOARD"), [wt, Yt] = tt.useState("BOARD"), [ct, Tt] = tt.useState("GM"), [q, Z] = tt.useState(!1), [nt, Vt] = tt.useState(!1), [Ut, It] = tt.useState(!1), [ue, Jt] = tt.useState(!1), [fa, $t] = tt.useState(null), [Y, et] = tt.useState(
    () => vo()
  ), [ut, zt] = tt.useState(
    {}
  ), xt = tt.useRef(q);
  xt.current = q;
  const ae = tt.useRef(null);
  tt.useEffect(() => () => {
    ae.current !== null && (window.clearTimeout(ae.current), ae.current = null);
  }, []);
  const dt = tt.useCallback((N) => {
    $t(N), ae.current !== null && window.clearTimeout(ae.current), ae.current = window.setTimeout(() => {
      $t((H) => H === N ? null : H), ae.current = null;
    }, 2800);
  }, []);
  tt.useEffect(() => f((N, H) => {
    if (et(vo()), xt.current) {
      It(!0);
      return;
    }
    v(
      (J) => {
        var At;
        let lt = ((At = N[0]) == null ? void 0 : At.id) ?? null;
        return J.activeBoardId && N.some((Lt) => Lt.id === J.activeBoardId) ? lt = J.activeBoardId : H && N.some((Lt) => Lt.id === H) && (lt = H), { boards: N, activeBoardId: lt };
      },
      { recordHistory: !1 }
    ), It(!1);
  }), [f, v]);
  const G = O.find((N) => N.id === p) ?? O[0] ?? null, g = (G == null ? void 0 : G.activeContracts.find((N) => N.id === B)) ?? null;
  function U() {
    Z(!0);
  }
  function $(N, H) {
    v((J) => ({
      ...J,
      boards: J.boards.map((lt) => lt.id === N ? H(lt) : lt)
    })), U();
  }
  function k(N) {
    G && $(G.id, N);
  }
  function pt(N) {
    var J, lt;
    if (N === (G == null ? void 0 : G.id)) return;
    if (q) {
      if (!window.confirm(
        "You have unsaved changes. Discard unsaved edits and switch boards?"
      )) return;
      const Lt = Kt(), Ne = Lt.find((_c) => _c.id === N) ?? Lt[0] ?? null;
      E({
        boards: Lt,
        activeBoardId: (Ne == null ? void 0 : Ne.id) ?? null
      }), V(((J = Ne == null ? void 0 : Ne.activeContracts[0]) == null ? void 0 : J.id) ?? null), Z(!1), It(!1), dt("Discarded unsaved edits and switched board.");
      return;
    }
    const H = O.find((At) => At.id === N);
    v((At) => ({ ...At, activeBoardId: N }), {
      recordHistory: !1
    }), V(((lt = H == null ? void 0 : H.activeContracts[0]) == null ? void 0 : lt.id) ?? null);
  }
  function mt(N) {
    var J;
    const H = Lg(N, { seed: Date.now(), contractCount: 4 });
    v((lt) => ({
      boards: [...lt.boards, H],
      activeBoardId: H.id
    })), V(((J = H.activeContracts[0]) == null ? void 0 : J.id) ?? null), U(), dt(`Created "${H.title}" (click Save to persist).`);
  }
  function St() {
    var H;
    if (!G) return;
    const N = {
      ...structuredClone(G),
      id: `board-${Date.now()}`,
      title: `${G.title} (Copy)`
    };
    v((J) => ({
      boards: [...J.boards, N],
      activeBoardId: N.id
    })), V(((H = N.activeContracts[0]) == null ? void 0 : H.id) ?? null), U(), dt("Board duplicated (click Save to persist).");
  }
  function K() {
    var At;
    if (!G) return;
    const N = q ? `Delete board "${G.title}"? Unsaved edits on this board will be lost.` : `Delete board "${G.title}" from studio? (Click Save to persist deletion.)`;
    if (!window.confirm(N)) return;
    const H = G.id, J = O.filter((Lt) => Lt.id !== H), lt = J[0] ?? null;
    v({
      boards: J,
      activeBoardId: (lt == null ? void 0 : lt.id) ?? null
    }), V(((At = lt == null ? void 0 : lt.activeContracts[0]) == null ? void 0 : At.id) ?? null), U(), dt(`Removed "${G.title}" (click Save to persist).`);
  }
  const at = tt.useCallback(async () => {
    if (!nt) {
      Vt(!0);
      try {
        const N = (G == null ? void 0 : G.id) ?? null;
        await c.gmBroadcastFullState(O, N, "STUDIO_SAVE"), Z(!1), It(!1), dt("Saved to Foundry world & synced open player windows.");
      } finally {
        Vt(!1);
      }
    }
  }, [nt, G == null ? void 0 : G.id, O, c, dt]), Xe = tt.useRef(at);
  Xe.current = at, tt.useEffect(() => {
    const N = (H) => {
      if (!(H.ctrlKey || H.metaKey) || H.altKey) return;
      const lt = H.key.toLowerCase();
      if (lt === "s") {
        H.preventDefault(), Xe.current();
        return;
      }
      Ip(H) || (lt === "z" && !H.shiftKey ? (H.preventDefault(), j() && (Z(!0), dt("Undid last change."))) : (lt === "y" || lt === "z" && H.shiftKey) && (H.preventDefault(), M() && (Z(!0), dt("Redid change."))));
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [j, M, dt]);
  function Zl() {
    var At, Lt;
    if (q && !window.confirm(
      "Discard unsaved studio edits and reload the latest board state from Foundry world?"
    ))
      return;
    const N = Kt(), H = ne(), J = (H && N.some((Ne) => Ne.id === H) ? H : (At = N[0]) == null ? void 0 : At.id) ?? null;
    E({ boards: N, activeBoardId: J });
    const lt = N.find((Ne) => Ne.id === J) ?? N[0];
    V(((Lt = lt == null ? void 0 : lt.activeContracts[0]) == null ? void 0 : Lt.id) ?? null), Z(!1), It(!1), dt("Reloaded latest board state from Foundry world.");
  }
  const Oa = tt.useCallback(
    async (N) => {
      G && (await c.pushBoard(G, N), q ? dt("Pushed board preview (click Save to persist edits to world).") : N && N.length > 0 ? dt(`Pushed "${G.title}" to ${N.length} player(s).`) : dt(`Pushed "${G.title}" to all players.`));
    },
    [G, q, c, dt]
  ), Ze = tt.useCallback(
    ({ userIds: N }) => Oa(N),
    [Oa]
  ), le = tt.useCallback(() => {
    c.closeBoard(G == null ? void 0 : G.id), dt("Closed board for all players.");
  }, [c, G == null ? void 0 : G.id, dt]);
  function Ot(N) {
    Yt(N), w(N);
  }
  function Ke() {
    D === "LIVE" ? w(wt) : (Yt(D), w("LIVE"));
  }
  async function Va() {
    var N;
    await ((N = game.boardforge) == null ? void 0 : N.toggleTracker());
  }
  function da() {
    if (!G) return;
    const N = qg(G.theme, Date.now());
    k((H) => ({
      ...H,
      activeContracts: [...H.activeContracts, N]
    })), V(N.id);
  }
  function pl() {
    if (!G) return;
    const N = Ab(G.theme, {
      seed: Date.now(),
      idPrefix: `contract-${Date.now()}`
    });
    k((H) => ({
      ...H,
      activeContracts: [...H.activeContracts, N]
    })), V(N.id), dt(`Rolled "${N.title}"`);
  }
  function Kl(N, H) {
    if (!G) return;
    const J = N + H;
    J < 0 || J >= G.activeContracts.length || k((lt) => {
      const At = [...lt.activeContracts], [Lt] = At.splice(N, 1);
      return At.splice(J, 0, Lt), { ...lt, activeContracts: At };
    });
  }
  function ka(N) {
    k((H) => ({
      ...H,
      activeContracts: H.activeContracts.map(
        (J) => J.id === N.id ? N : J
      )
    }));
  }
  function ki(N) {
    k((H) => ({
      ...H,
      activeContracts: H.activeContracts.filter((J) => J.id !== N)
    })), B === N && V(null);
  }
  function Jl(N) {
    var J;
    if (!G) return;
    const H = gb(G, N, {
      userId: ((J = game.user) == null ? void 0 : J.id) ?? "gm-studio",
      characterName: ct === "GM" ? "GM Preview" : "Adventurer",
      timestamp: Date.now()
    });
    H.ok && (k(() => H.board), dt(`Claimed "${H.contract.title}" in studio state.`));
  }
  function Qi(N, H) {
    k((J) => Sb(J, N, H));
  }
  function Xi(N, H) {
    const J = O.find((At) => At.id === N);
    if (!J) return;
    const lt = xb(J, H);
    lt.ok && ($(N, () => lt.board), dt("Twist marked revealed in studio state (Save to broadcast)."));
  }
  function ma(N, H, J) {
    var Lt;
    const lt = O.find((Ne) => Ne.id === N);
    if (!lt) return;
    const At = yb(lt, H, J, {
      userId: ((Lt = game.user) == null ? void 0 : Lt.id) ?? "gm-studio",
      isGM: ct === "GM"
    });
    At.ok && $(N, () => At.board);
  }
  function Zi(N, H, J) {
    $(
      N,
      (lt) => Tb(lt, H, J)
    );
  }
  function Ki() {
    if (!G) return;
    const N = new Blob([Ug(G)], {
      type: "application/json"
    }), H = URL.createObjectURL(N), J = document.createElement("a");
    J.href = H, J.download = `${G.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "board-forge"}.json`, J.click(), URL.revokeObjectURL(H), dt("Exported board JSON.");
  }
  function zc(N) {
    var H;
    v((J) => ({ boards: J.boards.some((Lt) => Lt.id === N.id) ? J.boards.map((Lt) => Lt.id === N.id ? N : Lt) : [...J.boards, N], activeBoardId: N.id })), V(((H = N.activeContracts[0]) == null ? void 0 : H.id) ?? null), U(), dt(`Imported "${N.title}" (click Save to persist).`);
  }
  async function $l(N, H) {
    G && (await c.gmUpdateContractStatus(G.id, N, H), dt(`Live contract status updated to ${H}.`));
  }
  async function yl(N, H) {
    G && (await c.gmUpdateQuestStatus(G.id, N, H), dt(`Live quest status updated to ${H}.`));
  }
  async function Ji(N) {
    G && (await c.gmRevealTwist(G.id, N), dt("GM Twist revealed live to all players!"));
  }
  async function $i(N) {
    et(N), await uy(N), dt(
      N ? "Public claim chat cards enabled." : "Public claim chat cards disabled (GM twist whispers still active)."
    );
  }
  const ia = D === "LIVE", Wn = !ia && !!G, xe = ia ? "studio-layout-fullpage" : G ? "" : "studio-layout-no-inspector";
  return /* @__PURE__ */ o.jsxs("div", { className: `studio-layout ${xe}`, children: [
    /* @__PURE__ */ o.jsxs("header", { className: "studio-topbar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "studio-topbar-left", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "studio-brand", children: [
          /* @__PURE__ */ o.jsx(Hp, { size: 16, className: "studio-brand-icon", "aria-hidden": "true" }),
          /* @__PURE__ */ o.jsx("h1", { children: "Board Forge" }),
          /* @__PURE__ */ o.jsx("span", { className: "studio-badge", children: "Foundry" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "studio-divider" }),
        /* @__PURE__ */ o.jsx(
          "select",
          {
            className: "studio-topbar-select",
            "aria-label": "Active World Board",
            value: (G == null ? void 0 : G.id) ?? "",
            disabled: O.length === 0,
            onChange: (N) => pt(N.target.value),
            children: O.length === 0 ? /* @__PURE__ */ o.jsx("option", { value: "", children: "No boards yet" }) : O.map((N) => /* @__PURE__ */ o.jsx("option", { value: N.id, children: N.title }, N.id))
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn",
            title: "Create a new sample board",
            onClick: () => mt((G == null ? void 0 : G.theme) ?? "tavern-wood"),
            children: [
              /* @__PURE__ */ o.jsx(Vi, { size: 14, "aria-hidden": "true" }),
              "New"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn",
            disabled: !G,
            title: "Clone active board",
            onClick: St,
            children: [
              /* @__PURE__ */ o.jsx(bp, { size: 13, "aria-hidden": "true" }),
              "Clone"
            ]
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-danger studio-btn-icon",
            disabled: !G,
            title: "Delete active board",
            "aria-label": "Delete active board",
            onClick: K,
            children: /* @__PURE__ */ o.jsx(_b, { size: 13, "aria-hidden": "true" })
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-topbar-center", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "studio-tabs", role: "tablist", "aria-label": "Studio Mode", children: [
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": D === "BOARD",
              className: `studio-tab ${D === "BOARD" ? "is-active" : ""}`,
              onClick: () => Ot("BOARD"),
              children: [
                /* @__PURE__ */ o.jsx(ib, { size: 13, "aria-hidden": "true" }),
                "Board"
              ]
            }
          ),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": D === "TRACKER",
              className: `studio-tab ${D === "TRACKER" ? "is-active" : ""}`,
              onClick: () => Ot("TRACKER"),
              children: [
                /* @__PURE__ */ o.jsx(oo, { size: 13, "aria-hidden": "true" }),
                "Tracker"
              ]
            }
          )
        ] }),
        !ia && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `studio-btn ${ct === "GM" ? "studio-btn-active" : ""}`,
            title: "Toggle GM vs Player preview",
            onClick: () => Tt((N) => N === "GM" ? "PLAYER" : "GM"),
            children: [
              /* @__PURE__ */ o.jsx(lb, { size: 13, "aria-hidden": "true" }),
              ct
            ]
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "studio-topbar-right", children: [
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-icon",
            disabled: !b,
            title: "Undo (Ctrl+Z)",
            "aria-label": "Undo",
            onClick: () => {
              j() && (Z(!0), dt("Undid last change."));
            },
            children: /* @__PURE__ */ o.jsx(kp, { size: 14, "aria-hidden": "true" })
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-icon",
            disabled: !R,
            title: "Redo (Ctrl+Y / Ctrl+Shift+Z)",
            "aria-label": "Redo",
            onClick: () => {
              M() && (Z(!0), dt("Redid change."));
            },
            children: /* @__PURE__ */ o.jsx(Rp, { size: 14, "aria-hidden": "true" })
          }
        ),
        /* @__PURE__ */ o.jsx("span", { className: "studio-divider" }),
        Ut && q && /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn studio-badge-warn",
            title: "Players updated live world state while you have unsaved edits. Click to discard local edits and reload.",
            onClick: Zl,
            children: [
              /* @__PURE__ */ o.jsx(ub, { size: 13, "aria-hidden": "true" }),
              "Reload"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `studio-btn ${q ? "studio-btn-dirty" : "studio-btn-primary"}`,
            disabled: nt,
            title: "Save to Foundry world (Ctrl+S)",
            onClick: () => void at(),
            children: [
              /* @__PURE__ */ o.jsx(cb, { size: 13, "aria-hidden": "true" }),
              nt ? "Saving…" : q ? "Save *" : "Save"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: `studio-btn studio-btn-live-toggle ${ia ? "is-active" : ""}`,
            "aria-pressed": ia,
            title: ia ? "Return to editor" : "Open Live Broadcast view",
            onClick: Ke,
            children: [
              /* @__PURE__ */ o.jsx(nb, { size: 13, "aria-hidden": "true" }),
              "Live"
            ]
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-icon",
            title: "Toggle Quest Tracker Window",
            "aria-label": "Toggle Quest Tracker Window",
            onClick: () => void Va(),
            children: /* @__PURE__ */ o.jsx(oo, { size: 14, "aria-hidden": "true" })
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-icon",
            title: "Import Board JSON",
            "aria-label": "Import Board JSON",
            onClick: () => Jt(!0),
            children: /* @__PURE__ */ o.jsx(Oc, { size: 14, "aria-hidden": "true" })
          }
        ),
        /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-icon",
            disabled: !G,
            title: "Export Board JSON",
            "aria-label": "Export Board JSON",
            onClick: Ki,
            children: /* @__PURE__ */ o.jsx(pp, { size: 14, "aria-hidden": "true" })
          }
        )
      ] })
    ] }),
    !ia && (Wn && G ? /* @__PURE__ */ o.jsxs("aside", { className: "studio-sidebar", children: [
      /* @__PURE__ */ o.jsxs(
        "div",
        {
          className: "studio-tabs studio-sidebar-tabs",
          role: "tablist",
          "aria-label": "Sidebar Panel",
          children: [
            /* @__PURE__ */ o.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": F === "BOARD",
                className: `studio-tab ${F === "BOARD" ? "is-active" : ""}`,
                onClick: () => I("BOARD"),
                children: [
                  /* @__PURE__ */ o.jsx(ib, { size: 13, "aria-hidden": "true" }),
                  "Board"
                ]
              }
            ),
            /* @__PURE__ */ o.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": F === "DESIGN",
                className: `studio-tab ${F === "DESIGN" ? "is-active" : ""}`,
                onClick: () => I("DESIGN"),
                children: [
                  /* @__PURE__ */ o.jsx(Np, { size: 13, "aria-hidden": "true" }),
                  "Design"
                ]
              }
            )
          ]
        }
      ),
      F === "BOARD" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(
          sb,
          {
            board: G,
            onChange: k,
            hideThemeSelect: !0
          }
        ),
        /* @__PURE__ */ o.jsx(
          Jp,
          {
            contracts: G.activeContracts,
            selectedContractId: B,
            onSelectContract: V,
            onAddEmpty: da,
            onRollRandom: pl,
            onMoveContract: Kl
          }
        )
      ] }) : /* @__PURE__ */ o.jsx(
        sy,
        {
          activeThemeId: G.theme,
          customCssVars: G.customCssVars,
          onSelectTheme: (N) => k((H) => ({ ...H, theme: N })),
          onChangeColorOverrides: (N) => k((H) => ({
            ...H,
            customCssVars: Object.keys(N).length > 0 ? N : void 0
          })),
          onResetColorOverrides: () => k((N) => {
            const H = { ...N };
            return delete H.customCssVars, H;
          })
        }
      )
    ] }) : /* @__PURE__ */ o.jsxs("aside", { className: "studio-sidebar", children: [
      /* @__PURE__ */ o.jsxs("section", { className: "studio-section", children: [
        /* @__PURE__ */ o.jsx("h2", { children: "Quick Create" }),
        /* @__PURE__ */ o.jsx("p", { className: "studio-muted-text", children: "Generate a theme-matched sample board or import JSON from Web Studio." }),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn",
            onClick: () => mt("tavern-wood"),
            children: [
              /* @__PURE__ */ o.jsx(Vi, { size: 13, "aria-hidden": "true" }),
              "Sample Tavern (Fantasy)"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn",
            onClick: () => mt("weathered-metal"),
            children: [
              /* @__PURE__ */ o.jsx(Vi, { size: 13, "aria-hidden": "true" }),
              "Sample Weathered Metal (Sci-Fi)"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn",
            onClick: () => mt("netrunner-terminal"),
            children: [
              /* @__PURE__ */ o.jsx(Vi, { size: 13, "aria-hidden": "true" }),
              "Sample Netrunner (Cyberpunk)"
            ]
          }
        ),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-primary",
            onClick: () => Jt(!0),
            children: [
              /* @__PURE__ */ o.jsx(Oc, { size: 13, "aria-hidden": "true" }),
              "Import Board JSON"
            ]
          }
        )
      ] }),
      G && /* @__PURE__ */ o.jsx(
        sb,
        {
          board: G,
          onChange: k
        }
      )
    ] })),
    /* @__PURE__ */ o.jsx("main", { className: `studio-canvas ${ia ? "studio-canvas-live" : ""}`, children: ia ? /* @__PURE__ */ o.jsx("div", { className: "ta-live-page", children: /* @__PURE__ */ o.jsxs("div", { className: "ta-live-container", children: [
      /* @__PURE__ */ o.jsxs("header", { className: "ta-live-header", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "ta-live-header-left", children: [
          /* @__PURE__ */ o.jsx("div", { className: "ta-live-header-icon", "aria-hidden": "true", children: /* @__PURE__ */ o.jsx(nb, { size: 18 }) }),
          /* @__PURE__ */ o.jsxs("div", { className: "ta-live-header-text", children: [
            /* @__PURE__ */ o.jsx("h2", { className: "ta-live-header-title", children: "Live Broadcast" }),
            /* @__PURE__ */ o.jsx("p", { className: "ta-live-header-subtitle", children: G ? `${G.title} · ${G.activeContracts.length} contract${G.activeContracts.length === 1 ? "" : "s"}` : "No active board selected" })
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "ta-live-back-btn",
            onClick: () => w(wt),
            children: [
              /* @__PURE__ */ o.jsx(rp, { size: 14, "aria-hidden": "true" }),
              "Back to Editor"
            ]
          }
        )
      ] }),
      q && /* @__PURE__ */ o.jsxs("section", { className: "ta-live-dirty-banner", children: [
        /* @__PURE__ */ o.jsxs("p", { className: "live-dirty-text", children: [
          "You have unsaved studio edits. Click ",
          /* @__PURE__ */ o.jsx("strong", { children: "Save *" }),
          " before using live contract actions if you want players to see your latest edits."
        ] }),
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            className: "studio-btn studio-btn-dirty",
            onClick: () => void at(),
            children: [
              /* @__PURE__ */ o.jsx(cb, { size: 13, "aria-hidden": "true" }),
              "Save Now"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ o.jsx(
        ry,
        {
          disabled: !G,
          onBroadcast: Ze,
          onCloseAll: le
        }
      ),
      /* @__PURE__ */ o.jsxs("section", { className: "ta-live-card", children: [
        /* @__PURE__ */ o.jsx("h3", { className: "ta-live-card-title", children: "Foundry Runtime & Chat Settings" }),
        /* @__PURE__ */ o.jsxs("p", { className: "live-card-desc", children: [
          "Authoritative GM Status:",
          " ",
          /* @__PURE__ */ o.jsx("strong", { children: bo() ? "Online" : "Offline" })
        ] }),
        /* @__PURE__ */ o.jsxs("label", { className: "studio-checkbox", children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: Y,
              onChange: (N) => void $i(N.target.checked)
            }
          ),
          "Post Public Claim Chat Card (in addition to GM twist whisper)"
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "live-runtime-actions", children: [
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn",
              onClick: () => void Va(),
              children: [
                /* @__PURE__ */ o.jsx(oo, { size: 13, "aria-hidden": "true" }),
                "Toggle Quest Tracker"
              ]
            }
          ),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              className: "studio-btn",
              onClick: Zl,
              children: [
                /* @__PURE__ */ o.jsx(ub, { size: 13, "aria-hidden": "true" }),
                "Sync From World"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("section", { className: "ta-live-card", children: [
        /* @__PURE__ */ o.jsxs("h3", { className: "ta-live-card-title", children: [
          "Live Contract Controls",
          G ? ` — ${G.title} (${G.activeContracts.length})` : ""
        ] }),
        /* @__PURE__ */ o.jsx("p", { className: "live-card-desc", children: "Actions below immediately update world state and broadcast to open player popouts." }),
        G ? G.activeContracts.length === 0 ? /* @__PURE__ */ o.jsx("p", { className: "live-card-desc", children: "No contracts on this board yet." }) : /* @__PURE__ */ o.jsx("div", { className: "studio-list", children: G.activeContracts.map((N) => {
          var lt;
          const H = N.gmTwist.trim().length > 0, J = !!ut[N.id];
          return /* @__PURE__ */ o.jsxs("div", { className: "live-contract-row", children: [
            /* @__PURE__ */ o.jsxs("div", { className: "live-contract-head", children: [
              /* @__PURE__ */ o.jsxs("div", { className: "live-contract-info", children: [
                /* @__PURE__ */ o.jsx("strong", { children: N.title }),
                " ",
                /* @__PURE__ */ o.jsxs("span", { className: "live-contract-meta", children: [
                  "· ",
                  N.faction,
                  " · Board: ",
                  /* @__PURE__ */ o.jsx("strong", { children: N.status }),
                  " · Quest: ",
                  /* @__PURE__ */ o.jsx("strong", { children: N.questStatus }),
                  (lt = N.claimedBy) != null && lt.characterName ? ` · Claimed by ${N.claimedBy.characterName}` : ""
                ] })
              ] }),
              /* @__PURE__ */ o.jsxs("div", { className: "studio-mini-actions", children: [
                N.status === "CLAIMED" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
                  /* @__PURE__ */ o.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "studio-mini-btn",
                      onClick: () => void $l(N.id, "OPEN"),
                      children: [
                        /* @__PURE__ */ o.jsx(Dp, { size: 12, "aria-hidden": "true" }),
                        "Reset Stub"
                      ]
                    }
                  ),
                  /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "studio-mini-btn",
                      onClick: () => void $l(N.id, "EXPIRED"),
                      children: "Expire"
                    }
                  )
                ] }) : /* @__PURE__ */ o.jsx(
                  "button",
                  {
                    type: "button",
                    className: "studio-mini-btn",
                    onClick: () => void $l(
                      N.id,
                      N.status === "EXPIRED" ? "OPEN" : "EXPIRED"
                    ),
                    children: N.status === "EXPIRED" ? "Reopen" : "Expire"
                  }
                ),
                N.status === "CLAIMED" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
                  /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "studio-mini-btn",
                      onClick: () => void yl(N.id, "ACTIVE"),
                      children: "Active"
                    }
                  ),
                  /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "studio-mini-btn",
                      onClick: () => void yl(N.id, "COMPLETED"),
                      children: "Complete"
                    }
                  ),
                  /* @__PURE__ */ o.jsx(
                    "button",
                    {
                      type: "button",
                      className: "studio-mini-btn",
                      onClick: () => void yl(N.id, "FAILED"),
                      children: "Failed"
                    }
                  )
                ] }),
                H && /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "studio-mini-btn",
                    onClick: () => zt((At) => ({
                      ...At,
                      [N.id]: !At[N.id]
                    })),
                    children: [
                      J ? /* @__PURE__ */ o.jsx(xp, { size: 12, "aria-hidden": "true" }) : /* @__PURE__ */ o.jsx(lb, { size: 12, "aria-hidden": "true" }),
                      J ? "Hide Twist" : "Peek Twist"
                    ]
                  }
                ),
                H && !N.twistRevealed && /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "studio-mini-btn studio-mini-btn-accent",
                    onClick: () => void Ji(N.id),
                    children: [
                      /* @__PURE__ */ o.jsx(ho, { size: 12, "aria-hidden": "true" }),
                      "Reveal Twist"
                    ]
                  }
                ),
                /* @__PURE__ */ o.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "studio-mini-btn",
                    onClick: () => {
                      V(N.id), Ot("BOARD");
                    },
                    children: [
                      /* @__PURE__ */ o.jsx(Ap, { size: 12, "aria-hidden": "true" }),
                      "Edit"
                    ]
                  }
                )
              ] })
            ] }),
            H && (J || N.twistRevealed) && /* @__PURE__ */ o.jsxs("div", { className: "studio-twist-box", children: [
              /* @__PURE__ */ o.jsxs("span", { className: "studio-twist-warning", children: [
                /* @__PURE__ */ o.jsx(ho, { size: 12, "aria-hidden": "true" }),
                N.twistRevealed ? "Revealed Complication (Visible to Players)" : "GM Twist (Hidden from Players)"
              ] }),
              /* @__PURE__ */ o.jsx("div", { style: { fontSize: "0.82rem" }, children: N.gmTwist })
            ] })
          ] }, N.id);
        }) }) : /* @__PURE__ */ o.jsx("p", { className: "live-card-desc", children: "No active board selected. Return to the editor to create or import a board." })
      ] })
    ] }) }) : G ? D === "BOARD" ? /* @__PURE__ */ o.jsx(
      ap,
      {
        board: G,
        previewRole: ct,
        selectedContractId: B,
        onSelectContract: V,
        onClaimContract: Jl,
        onUpdateStatus: Qi,
        onRevealTwist: (N) => Xi(G.id, N)
      }
    ) : /* @__PURE__ */ o.jsx(
      Kp,
      {
        boards: O,
        activeTheme: G.theme,
        customCssVars: G.customCssVars,
        previewRole: ct,
        onToggleObjective: ma,
        onUpdateQuestStatus: Zi,
        onRevealTwist: Xi
      }
    ) : /* @__PURE__ */ o.jsx("div", { className: "studio-live-panel", children: /* @__PURE__ */ o.jsxs("section", { className: "studio-section", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "No Boards in This World Yet" }),
      /* @__PURE__ */ o.jsxs("p", { className: "studio-muted-text", children: [
        "Generate a sample board from the left sidebar or import an exported Board Forge JSON file, then click ",
        /* @__PURE__ */ o.jsx("strong", { children: "Save" }),
        " to persist it to your Foundry world."
      ] })
    ] }) }) }),
    Wn && G && /* @__PURE__ */ o.jsx("aside", { className: "studio-inspector", children: /* @__PURE__ */ o.jsx(
      Zp,
      {
        contract: g,
        onChange: ka,
        onDelete: ki,
        onRollRandom: pl
      }
    ) }),
    /* @__PURE__ */ o.jsx(
      $p,
      {
        open: ue,
        onClose: () => Jt(!1),
        onImport: zc
      }
    ),
    fa && /* @__PURE__ */ o.jsx("div", { className: "studio-toast", role: "status", "aria-live": "polite", children: fa })
  ] });
}
function fy(c, f) {
  const d = c.ArtifactStudioShell;
  class r extends d {
    constructor() {
      super({
        id: "board-forge-studio"
      });
      ye(this, "listeners", /* @__PURE__ */ new Set());
      ye(this, "subscribeWorldState", (M) => (this.listeners.add(M), () => {
        this.listeners.delete(M);
      }));
    }
    notifyWorldStateUpdated(M, E) {
      for (const b of this.listeners)
        b(M, E);
    }
    getStyles() {
      return [
        { id: "bf-themes-css", css: Ig },
        { id: "bf-studio-css", css: Wg }
      ];
    }
    getTailwindPropertiesStyleId() {
      return null;
    }
    mountContent(M) {
      const E = Fg.createRoot(M);
      return E.render(
        kg.createElement(oy, {
          socket: f,
          subscribeWorldState: this.subscribeWorldState
        })
      ), () => {
        E.unmount();
      };
    }
    async _onClose(M) {
      var E;
      this.listeners.clear(), await ((E = super._onClose) == null ? void 0 : E.call(this, M));
    }
  }
  return ye(r, "DEFAULT_OPTIONS", {
    id: "board-forge-studio",
    classes: ["ta-studio-window", "board-forge-window", "board-forge-studio-window"],
    window: {
      title: "Board Forge Studio",
      icon: "fa-solid fa-scroll",
      resizable: !0,
      minimizable: !0
    },
    position: {
      width: 1280,
      height: 820
    }
  }), new r();
}
function P(c) {
  return c.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function rb(c) {
  const f = Object.entries(go(c));
  return f.length === 0 ? "" : ` style="${f.map(([d, r]) => `${P(d)}:${P(r)}`).join(";")}"`;
}
function dy(c, f) {
  const d = c.ArtifactPopoutShell;
  class r extends d {
    constructor() {
      super(...arguments);
      ye(this, "currentBoard", null);
      ye(this, "peekingContractIds", /* @__PURE__ */ new Set());
      ye(this, "pendingClaimIds", /* @__PURE__ */ new Set());
      ye(this, "pendingClaimTimers", /* @__PURE__ */ new Set());
    }
    setBoard(E) {
      this.currentBoard = E;
    }
    async _renderHTML() {
      var V;
      const E = this.currentBoard ?? $n(), b = document.createElement("div");
      if (b.className = "bf-foundry-wrap", !E)
        return b.innerHTML = '<div class="bf-empty-state">No active job board. A GM can import or create one from the Tabletop Artifacts toolbar.</div>', b;
      const R = Na(E.theme), O = !!((V = game.user) != null && V.isGM), p = bo(), B = E.activeContracts.map((D) => {
        var nt, Vt;
        const w = !O && E.settings.showTwistsToGMOnly ? Fn(D) : D, F = `--bf-tilt: ${w.visual.rotationDeg}deg;`;
        if (w.status === "CLAIMED") {
          const Ut = R === "cyber-crt" ? `[CLAIMED // ${P(((nt = w.claimedBy) == null ? void 0 : nt.characterName) ?? "RUNNER")}]` : `ACCEPTED by ${P(((Vt = w.claimedBy) == null ? void 0 : Vt.characterName) ?? "Party")}`;
          return `
              <article class="bf-card-stub" style="${F}" data-contract-id="${P(w.id)}">
                <span class="bf-pin" data-pin="${P(w.visual.pinStyle)}"></span>
                <div class="bf-card-faction">${P(w.faction)}</div>
                <h3 class="bf-card-title">${P(w.title)}</h3>
                <div class="bf-stub-badge">${Ut}</div>
                ${O ? `<div class="bf-gm-bar">
                        <button type="button" class="bf-gm-chip" data-action="status" data-status="OPEN" data-contract-id="${P(w.id)}">Reset Stub</button>
                        <button type="button" class="bf-gm-chip" data-action="status" data-status="EXPIRED" data-contract-id="${P(w.id)}">Expire</button>
                      </div>` : ""}
              </article>
            `;
        }
        const I = w.objectives.map(
          (Ut) => `
              <li class="bf-objective-item ${Ut.completed ? "bf-completed" : ""} ${Ut.isTwistObjective ? "bf-twist-obj" : ""}">
                <span>${Ut.completed ? "☑" : "☐"}</span>
                <span>${Ut.isTwistObjective ? "[TWIST] " : ""}${P(Ut.text)}</span>
              </li>`
        ).join(""), Yt = w.gmTwist.trim().length > 0 && (w.twistRevealed || O && this.peekingContractIds.has(w.id)) ? `<div class="bf-twist-banner">
                <span class="bf-twist-label">${w.twistRevealed ? "Revealed Complication" : "GM Twist (Hidden from Players)"}</span>
                ${P(w.gmTwist)}
              </div>` : "", ct = w.status === "OPEN" && (E.settings.allowPlayerClaims || O) && p, Tt = p ? !E.settings.allowPlayerClaims && !O ? "Player claims are disabled for this board" : "" : "GM must be online to accept contracts", q = w.status === "OPEN" ? `<button type="button" class="bf-action-btn" data-action="claim" data-contract-id="${P(w.id)}" ${ct ? "" : "disabled"} ${Tt ? `title="${P(Tt)}"` : ""}>
                  ${R === "cyber-crt" ? "ACCEPT // DOWNLOAD GIG" : "Accept / Tear Off Contract"}
                </button>` : '<div class="bf-stub-badge">EXPIRED</div>', Z = O ? `<div class="bf-gm-bar">
                <button type="button" class="bf-gm-chip" data-action="status" data-status="${w.status === "EXPIRED" ? "OPEN" : "EXPIRED"}" data-contract-id="${P(w.id)}">
                  ${w.status === "EXPIRED" ? "Reopen" : "Expire"}
                </button>
                ${w.gmTwist.trim().length > 0 && !w.twistRevealed ? `<button type="button" class="bf-gm-chip" data-action="peek" data-contract-id="${P(w.id)}">
                        ${this.peekingContractIds.has(w.id) ? "Hide Twist" : "Peek Twist"}
                      </button>
                      <button type="button" class="bf-gm-chip" data-action="reveal" data-contract-id="${P(w.id)}">
                        Reveal Twist
                      </button>` : ""}
              </div>` : "";
        return `
            <article class="bf-card ${w.status === "EXPIRED" ? "bf-is-expired" : ""}" style="${F}" data-contract-id="${P(w.id)}">
              <span class="bf-pin" data-pin="${P(w.visual.pinStyle)}"></span>
              <div class="bf-card-top">
                <span class="bf-card-faction">${P(w.faction)}</span>
                <span class="bf-risk-badge bf-risk-${P(w.riskLevel)}">${P(w.riskLevel)}</span>
              </div>
              <h3 class="bf-card-title">${P(w.title)}</h3>
              <p class="bf-card-summary">${P(w.summary)}</p>
              <div class="bf-meta-row">
                <span><strong>Location:</strong> ${P(w.location)}</span>
                <span><strong>Payout:</strong> ${P(w.payout)}</span>
                ${w.timeLimit ? `<span><strong>Deadline:</strong> ${P(w.timeLimit)}</span>` : ""}
              </div>
              ${I ? `<ul class="bf-objectives-list">${I}</ul>` : ""}
              ${Yt}
              ${q}
              ${Z}
            </article>
          `;
      }).join("");
      return b.innerHTML = `
        <section class="bf-theme-root bf-board-surface" data-artifact-theme="${P(R)}"${rb(E.customCssVars)}>
          <header class="bf-board-header">
            <div>
              <h2 class="bf-board-title">${P(E.title)}</h2>
              ${E.subtitle ? `<p class="bf-board-subtitle">${P(E.subtitle)}</p>` : ""}
            </div>
            ${p ? "" : '<span class="bf-origin-badge" title="GM must be online to accept contracts">GM Offline (Read-Only)</span>'}
          </header>
          <div class="bf-cards-grid">${B}</div>
        </section>
      `, b.addEventListener("click", (D) => {
        var wt;
        const w = (wt = D.target) == null ? void 0 : wt.closest(
          "button[data-action]"
        );
        if (!w) return;
        const F = w.dataset.action, I = w.dataset.contractId;
        if (I)
          if (F === "claim") {
            if (this.pendingClaimIds.has(I) || w.disabled) return;
            this.pendingClaimIds.add(I), w.disabled = !0;
            const Yt = w.closest(".bf-card");
            Yt == null || Yt.classList.add("bf-is-tearing");
            const ct = window.setTimeout(() => {
              var Tt;
              this.pendingClaimTimers.delete(ct), this.pendingClaimIds.delete(I), f.requestClaim(
                E.id,
                I,
                ((Tt = game.user) == null ? void 0 : Tt.id) ?? "unknown",
                ty()
              );
            }, 480);
            this.pendingClaimTimers.add(ct);
          } else F === "status" && w.dataset.status ? f.gmUpdateContractStatus(
            E.id,
            I,
            w.dataset.status
          ) : F === "peek" ? (this.peekingContractIds.has(I) ? this.peekingContractIds.delete(I) : this.peekingContractIds.add(I), this.render(!0)) : F === "reveal" && f.gmRevealTwist(E.id, I);
      }), b;
    }
    _replaceHTML(E, b) {
      var F;
      const R = this.currentBoard ?? $n(), O = Na(R == null ? void 0 : R.theme), p = !!((F = game.user) != null && F.isGM);
      this.setChromeless(this.element, !0), this.applyTheme(this.element, O, R == null ? void 0 : R.customCssVars);
      const B = [
        {
          label: "Tracker",
          icon: "fa-solid fa-list-check",
          title: "Toggle Quest Tracker",
          onClick: () => {
            var I;
            (I = game.boardforge) == null || I.toggleTracker();
          }
        }
      ];
      p && B.push({
        label: "Edit",
        icon: "fa-solid fa-pen-to-square",
        title: "Open Board Forge Studio",
        onClick: () => {
          var I;
          (I = game.boardforge) == null || I.openManager();
        }
      });
      const V = typeof E == "string" ? (() => {
        const I = document.createElement("div");
        return I.textContent = E, I;
      })() : E, D = () => {
        this.close();
      }, w = this.buildChromelessFrame({
        title: (R == null ? void 0 : R.title) ?? "Job Board",
        showTitle: !0,
        controls: B,
        body: V,
        onClose: D
      });
      b.replaceChildren(w.frame), this.attachChromelessInteractions(this.element, w.header, {
        enableEsc: !0,
        onClose: D
      });
    }
    _onClose(E) {
      var b;
      for (const R of this.pendingClaimTimers)
        window.clearTimeout(R);
      this.pendingClaimTimers.clear(), this.pendingClaimIds.clear(), (b = super._onClose) == null || b.call(this, E);
    }
  }
  ye(r, "DEFAULT_OPTIONS", {
    id: "board-forge-job-board",
    classes: ["board-forge-window", "board-forge-board-shell"],
    window: {
      title: "Board Forge — Job Board",
      icon: "fa-solid fa-scroll",
      resizable: !0
    },
    position: {
      width: 980,
      height: 680
    }
  });
  class v extends d {
    constructor() {
      super(...arguments);
      ye(this, "boardsCache", null);
      ye(this, "themeOverride", null);
      ye(this, "customCssVarsOverride");
    }
    setBoards(E, b, R) {
      this.boardsCache = E, b !== void 0 && (this.themeOverride = b, this.customCssVarsOverride = R);
    }
    resolveTrackerAppearance() {
      var p, B;
      const E = this.boardsCache ?? Kt(), b = $n(), R = this.themeOverride ?? (b == null ? void 0 : b.theme) ?? ((p = E[0]) == null ? void 0 : p.theme) ?? "tavern-wood", O = this.themeOverride !== null ? this.customCssVarsOverride : (b == null ? void 0 : b.customCssVars) ?? ((B = E[0]) == null ? void 0 : B.customCssVars);
      return {
        resolvedTheme: Na(R),
        customCssVars: O
      };
    }
    async _renderHTML() {
      var wt, Yt;
      const E = this.boardsCache ?? Kt(), { resolvedTheme: b, customCssVars: R } = this.resolveTrackerAppearance(), O = !!((wt = game.user) != null && wt.isGM), p = ((Yt = game.user) == null ? void 0 : Yt.id) ?? "", B = bo(), V = Cb(E), D = V.filter((ct) => ct.contract.questStatus === "ACTIVE"), w = V.filter((ct) => ct.contract.questStatus !== "ACTIVE"), F = (ct) => {
        var ue;
        const Tt = E.find((Jt) => Jt.id === ct.boardId), q = O ? ct.contract : Fn(ct.contract), Z = B && !!(Tt && pb(Tt, q, p, O)), nt = B ? Z ? "" : "Only the claiming player or GM can check off these objectives" : "GM must be online to update quest objectives", Vt = q.objectives.map(
          (Jt) => `
            <li class="bf-objective-item ${Jt.completed ? "bf-completed" : ""} ${Jt.isTwistObjective ? "bf-twist-obj" : ""}">
              <label style="display:flex;gap:8px;cursor:${Z ? "pointer" : "not-allowed"};" ${nt ? `title="${P(nt)}"` : ""}>
                <input
                  type="checkbox"
                  data-action="toggle-obj"
                  data-board-id="${P(ct.boardId)}"
                  data-contract-id="${P(q.id)}"
                  data-objective-id="${P(Jt.id)}"
                  ${Jt.completed ? "checked" : ""}
                  ${Z ? "" : "disabled"}
                />
                <span>${Jt.isTwistObjective ? "[TWIST] " : ""}${P(Jt.text)}</span>
              </label>
            </li>`
        ).join(""), Ut = q.gmTwist.trim().length > 0 && (O || q.twistRevealed) ? `<div class="bf-twist-banner">
                <span class="bf-twist-label">${q.twistRevealed ? "Revealed Complication" : "GM Twist (Hidden from Players)"}</span>
                ${P(q.gmTwist)}
              </div>` : "", It = O ? `<div class="bf-gm-bar">
              ${q.gmTwist.trim().length > 0 && !q.twistRevealed ? `<button type="button" class="bf-gm-chip" data-action="reveal" data-board-id="${P(ct.boardId)}" data-contract-id="${P(q.id)}">Reveal Twist</button>` : ""}
              <button type="button" class="bf-gm-chip" data-action="qstatus" data-qstatus="ACTIVE" data-board-id="${P(ct.boardId)}" data-contract-id="${P(q.id)}">Active</button>
              <button type="button" class="bf-gm-chip" data-action="qstatus" data-qstatus="COMPLETED" data-board-id="${P(ct.boardId)}" data-contract-id="${P(q.id)}">Complete</button>
              <button type="button" class="bf-gm-chip" data-action="qstatus" data-qstatus="FAILED" data-board-id="${P(ct.boardId)}" data-contract-id="${P(q.id)}">Failed</button>
            </div>` : "";
        return `
          <article class="bf-tracker-card">
            <div class="bf-card-top">
              <div>
                <span class="bf-origin-badge">${P(ct.boardTitle)}</span>
                <span class="bf-card-faction">${P(q.faction)}</span>
              </div>
              <span class="bf-quest-stamp bf-quest-${P(q.questStatus)}">${P(q.questStatus)}</span>
            </div>
            <h3 class="bf-card-title">${P(q.title)}</h3>
            <div class="bf-meta-row">
              <span><strong>Claimed:</strong> ${P(((ue = q.claimedBy) == null ? void 0 : ue.characterName) ?? "Party")}</span>
              <span><strong>Payout:</strong> ${P(q.payout)}</span>
              ${q.timeLimit ? `<span><strong>Time:</strong> ${P(q.timeLimit)}</span>` : ""}
            </div>
            <ul class="bf-objectives-list">${Vt}</ul>
            ${Ut}
            ${It}
          </article>
        `;
      }, I = document.createElement("div");
      return I.className = "bf-foundry-wrap", I.innerHTML = `
        <section class="bf-theme-root bf-tracker-shell" data-artifact-theme="${P(b)}"${rb(R)}>
          <header class="bf-board-header">
            <div>
              <h2 class="bf-board-title">Active Quest Log</h2>
              <p class="bf-board-subtitle">${D.length} active · ${w.length} archived</p>
            </div>
          </header>
          ${D.length === 0 ? '<p class="bf-board-subtitle">No active quests yet. Accept a contract on any Job Board to track it here.</p>' : `<div class="bf-tracker-list">${D.map(F).join("")}</div>`}
          ${w.length > 0 ? `<details class="bf-archive-details">
                  <summary>Completed / Failed Archive (${w.length})</summary>
                  <div class="bf-tracker-list">${w.map(F).join("")}</div>
                </details>` : ""}
        </section>
      `, I.addEventListener("change", (ct) => {
        var Vt;
        const Tt = (Vt = ct.target) == null ? void 0 : Vt.closest(
          'input[data-action="toggle-obj"]'
        );
        if (!Tt) return;
        const { boardId: q, contractId: Z, objectiveId: nt } = Tt.dataset;
        !q || !Z || !nt || f.requestToggleObjective(q, Z, nt, p);
      }), I.addEventListener("click", (ct) => {
        var Ut;
        const Tt = (Ut = ct.target) == null ? void 0 : Ut.closest(
          "button[data-action]"
        );
        if (!Tt) return;
        const { action: q, boardId: Z, contractId: nt, qstatus: Vt } = Tt.dataset;
        !Z || !nt || (q === "reveal" ? f.gmRevealTwist(Z, nt) : q === "qstatus" && Vt && f.gmUpdateQuestStatus(
          Z,
          nt,
          Vt
        ));
      }), I;
    }
    _replaceHTML(E, b) {
      const { resolvedTheme: R, customCssVars: O } = this.resolveTrackerAppearance();
      this.setChromeless(this.element, !0), this.applyTheme(this.element, R, O);
      const p = typeof E == "string" ? (() => {
        const D = document.createElement("div");
        return D.textContent = E, D;
      })() : E, B = () => {
        this.close();
      }, V = this.buildChromelessFrame({
        title: "Active Quest Log",
        showTitle: !0,
        controls: [],
        body: p,
        onClose: B
      });
      b.replaceChildren(V.frame), this.attachChromelessInteractions(this.element, V.header, {
        enableEsc: !0,
        onClose: B
      });
    }
    _onClose(E) {
      var b;
      (b = super._onClose) == null || b.call(this, E);
    }
  }
  return ye(v, "DEFAULT_OPTIONS", {
    id: "board-forge-quest-tracker",
    classes: ["board-forge-window", "board-forge-tracker-shell"],
    window: {
      title: "Board Forge — Active Quest Log",
      icon: "fa-solid fa-list-check",
      resizable: !0
    },
    position: {
      width: 420,
      height: 620
    }
  }), {
    boardShell: new r(),
    trackerShell: new v()
  };
}
function Zn(c) {
  return c.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
async function my(c, f) {
  var r, v, j;
  const d = ((r = f.claimedBy) == null ? void 0 : r.characterName) ?? "Party";
  if (vo() && await ChatMessage.create({
    speaker: { alias: c.title },
    content: `<div class="bf-chat-card"><strong>${Zn(d)}</strong> claimed contract: <em>${Zn(f.title)}</em> (${Zn(f.payout)}).</div>`
  }), f.gmTwist.trim().length > 0) {
    const M = ((j = (v = game.users) == null ? void 0 : v.contents) == null ? void 0 : j.filter((E) => E.isGM).map((E) => E.id)) ?? (game.user ? [game.user.id] : []);
    await ChatMessage.create({
      speaker: { alias: "Board Forge — GM Secret" },
      whisper: M,
      content: `<div class="bf-chat-twist"><strong>Hidden Twist (${Zn(f.title)}):</strong><p>${Zn(f.gmTwist)}</p></div>`
    });
  }
}
class hy {
  constructor(f, d) {
    ye(this, "lib");
    ye(this, "callbacks");
    ye(this, "mutationQueue", Promise.resolve());
    this.lib = f, this.callbacks = d;
  }
  /**
   * Serializes authoritative GM mutations so simultaneous player claims,
   * objective toggles, and studio saves never overwrite each other.
   */
  enqueueMutation(f) {
    const d = this.mutationQueue.then(f, f);
    return this.mutationQueue = d.then(
      () => {
      },
      () => {
      }
    ), d;
  }
  init() {
    this.lib.socket.registerHandler(
      fo,
      "event",
      (f) => {
        this.handleIncoming(f);
      }
    );
  }
  emitToAll(f) {
    this.lib.socket.emit(fo, "event", f, {
      includeSelf: !1
    });
  }
  emitToUsers(f, d) {
    this.lib.socket.emit(fo, "event", f, {
      includeSelf: !1,
      targetUserIds: d
    });
  }
  async pushBoard(f, d) {
    const r = Jn(f), v = {
      type: "OPEN_BOARD",
      boardId: f.id,
      board: r,
      openTracker: !1
    };
    d && d.length > 0 ? this.emitToUsers(v, d) : this.emitToAll(v), this.callbacks.onOpenBoard(f, !1);
  }
  closeBoard(f) {
    const d = {
      type: "CLOSE_BOARD",
      ...f ? { boardId: f } : {}
    };
    this.emitToAll(d), this.callbacks.onCloseBoard(f);
  }
  requestClaim(f, d, r, v) {
    var E, b;
    const j = (E = game.users) == null ? void 0 : E.activeGM;
    if (!j) {
      (b = ui.notifications) == null || b.warn("A GM must be online to accept contracts.");
      return;
    }
    const M = {
      type: "CLAIM_CONTRACT",
      boardId: f,
      contractId: d,
      userId: r,
      characterName: v,
      timestamp: Date.now()
    };
    Me() ? this.processClaimAuthoritative(M) : this.emitToUsers(M, [j.id]);
  }
  requestToggleObjective(f, d, r, v) {
    var E, b;
    const j = (E = game.users) == null ? void 0 : E.activeGM;
    if (!j) {
      (b = ui.notifications) == null || b.warn("A GM must be online to update quest objectives.");
      return;
    }
    const M = {
      type: "TOGGLE_OBJECTIVE",
      boardId: f,
      contractId: d,
      objectiveId: r,
      userId: v
    };
    Me() ? this.processToggleObjectiveAuthoritative(M) : this.emitToUsers(M, [j.id]);
  }
  async gmRevealTwist(f, d) {
    Me() && await this.enqueueMutation(async () => {
      if (!Me()) return;
      const r = Kt(), v = r.find((b) => b.id === f);
      if (!v) return;
      const j = xb(v, d);
      if (!j.ok) return;
      const M = r.map((b) => b.id === f ? j.board : b), E = await qi(M, ne());
      this.emitToAll({
        type: "REVEAL_TWIST",
        boardId: f,
        contractId: d,
        contract: j.contract
      }), this.emitToAll({
        type: "UPDATE_STATE",
        boards: E,
        activeBoardId: ne(),
        reason: "REVEAL_TWIST"
      }), this.callbacks.onTwistRevealed(f, j.contract), this.callbacks.onStateUpdated(Kt(), ne());
    });
  }
  async gmUpdateContractStatus(f, d, r) {
    Me() && await this.enqueueMutation(async () => {
      if (!Me()) return;
      const j = Kt().map(
        (E) => E.id === f ? Sb(E, d, r) : E
      ), M = await qi(j, ne());
      this.emitToAll({
        type: "UPDATE_STATE",
        boards: M,
        activeBoardId: ne(),
        reason: "UPDATE_CONTRACT_STATUS"
      }), this.callbacks.onStateUpdated(Kt(), ne());
    });
  }
  async gmUpdateQuestStatus(f, d, r) {
    Me() && await this.enqueueMutation(async () => {
      if (!Me()) return;
      const j = Kt().map(
        (E) => E.id === f ? Tb(E, d, r) : E
      ), M = await qi(j, ne());
      this.emitToAll({
        type: "UPDATE_STATE",
        boards: M,
        activeBoardId: ne(),
        reason: "UPDATE_QUEST_STATUS"
      }), this.callbacks.onStateUpdated(Kt(), ne());
    });
  }
  async gmBroadcastFullState(f, d, r = "SYNC") {
    Me() && await this.enqueueMutation(async () => {
      if (!Me()) return;
      const v = await qi(f, d);
      this.emitToAll({
        type: "UPDATE_STATE",
        boards: v,
        activeBoardId: d,
        reason: r
      }), this.callbacks.onStateUpdated(Kt(), d);
    });
  }
  async handleIncoming(f) {
    var d, r;
    switch (f.type) {
      case "OPEN_BOARD": {
        const v = (d = game.user) != null && d.isGM ? Kt().find((j) => j.id === f.boardId) ?? f.board : f.board;
        this.callbacks.onOpenBoard(v, f.openTracker);
        break;
      }
      case "CLOSE_BOARD": {
        this.callbacks.onCloseBoard(f.boardId);
        break;
      }
      case "CLAIM_CONTRACT": {
        Me() && await this.processClaimAuthoritative(f);
        break;
      }
      case "TOGGLE_OBJECTIVE": {
        Me() && await this.processToggleObjectiveAuthoritative(f);
        break;
      }
      case "REVEAL_TWIST": {
        this.callbacks.onTwistRevealed(f.boardId, f.contract);
        break;
      }
      case "UPDATE_STATE": {
        const v = (r = game.user) != null && r.isGM ? Kt() : f.boards;
        this.callbacks.onStateUpdated(v, f.activeBoardId);
        break;
      }
    }
  }
  async processClaimAuthoritative(f) {
    await this.enqueueMutation(async () => {
      var E;
      const d = Kt(), r = d.find((b) => b.id === f.boardId);
      if (!r) return;
      const v = gb(r, f.contractId, {
        userId: f.userId,
        characterName: f.characterName,
        timestamp: f.timestamp
      });
      if (!v.ok) {
        const b = d.map(Jn);
        this.emitToAll({
          type: "UPDATE_STATE",
          boards: b,
          activeBoardId: ne(),
          reason: `CLAIM_REJECTED_${v.reason}`
        });
        return;
      }
      const j = d.map(
        (b) => b.id === f.boardId ? v.board : b
      ), M = await qi(j, ne());
      await my(v.board, v.contract), this.emitToAll({
        type: "UPDATE_STATE",
        boards: M,
        activeBoardId: ne(),
        reason: "CLAIM_CONTRACT"
      }), v.board.settings.autoTrackOnClaim && (this.callbacks.onOpenBoard(v.board, !0), f.userId && f.userId !== ((E = game.user) == null ? void 0 : E.id) && this.emitToUsers(
        {
          type: "OPEN_BOARD",
          boardId: v.board.id,
          board: Jn(v.board),
          openTracker: !0
        },
        [f.userId]
      )), this.callbacks.onStateUpdated(Kt(), ne());
    });
  }
  async processToggleObjectiveAuthoritative(f) {
    await this.enqueueMutation(async () => {
      var b, R;
      const d = Kt(), r = d.find((O) => O.id === f.boardId);
      if (!r) return;
      const v = (R = (b = game.users) == null ? void 0 : b.contents) == null ? void 0 : R.find((O) => O.id === f.userId), j = yb(r, f.contractId, f.objectiveId, {
        userId: f.userId,
        isGM: !!(v != null && v.isGM)
      });
      if (!j.ok) return;
      const M = d.map(
        (O) => O.id === f.boardId ? j.board : O
      ), E = await qi(M, ne());
      this.emitToAll({
        type: "UPDATE_STATE",
        boards: E,
        activeBoardId: ne(),
        reason: "TOGGLE_OBJECTIVE"
      }), this.callbacks.onStateUpdated(Kt(), ne());
    });
  }
}
let Et = null, kl = null, Ql = null;
function by() {
  const c = game.modules.get(In);
  return !(c != null && c.active) || !c.api ? (console.error(
    `[${De}] Required dependency "${In}" is not active or did not expose an API.`
  ), null) : c.api;
}
Hooks.once("init", () => {
  Pp();
});
Hooks.once("ready", () => {
  const c = by();
  c && (Ql = new hy(c, {
    onStateUpdated: (f, d) => {
      const r = f.find((v) => v.id === d) ?? f[0] ?? null;
      Et != null && Et.boardShell.rendered && r && (Et.boardShell.setBoard(r), Et.boardShell.render(!0)), Et != null && Et.trackerShell.rendered ? (Et.trackerShell.setBoards(f, r == null ? void 0 : r.theme, r == null ? void 0 : r.customCssVars), Et.trackerShell.render(!0)) : Et && Et.trackerShell.setBoards(f, r == null ? void 0 : r.theme, r == null ? void 0 : r.customCssVars), kl != null && kl.rendered && kl.notifyWorldStateUpdated(f, d);
    },
    onOpenBoard: (f, d) => {
      if (Et && (Et.boardShell.setBoard(f), Et.boardShell.render(!0), d)) {
        const r = Kt(), v = r.some((j) => j.id === f.id) ? r.map((j) => j.id === f.id ? f : j) : [...r, f];
        Et.trackerShell.setBoards(v, f.theme, f.customCssVars), Et.trackerShell.render(!0);
      }
    },
    onCloseBoard: () => {
      Et != null && Et.boardShell.rendered && Et.boardShell.close();
    },
    onTwistRevealed: (f, d) => {
      var r;
      (r = ui.notifications) == null || r.warn(
        `Complication Revealed on "${d.title}": ${d.gmTwist}`
      );
    }
  }), Et = dy(c, Ql), kl = fy(c, Ql), Ql.init(), ly(), c.toolbar.registerTool({
    id: De,
    label: "Board Forge",
    icon: "fa-solid fa-scroll",
    description: "Open Board Forge Studio to build, manage & push job boards",
    order: 30,
    gmOnly: !0,
    onClick: () => {
      var f;
      (f = game.boardforge) == null || f.openManager();
    }
  }), game.boardforge = {
    async open(f, d) {
      var v, j;
      if (!Et || !Ql) return;
      if (f) {
        const M = po(f);
        if (!M.ok) {
          (v = ui.notifications) == null || v.error(
            `Invalid Board Forge data: ${M.errors.join(" ")}`
          );
          return;
        }
        const E = M.value;
        if (Me()) {
          const b = Kt(), O = b.some((p) => p.id === E.id) ? b.map((p) => p.id === E.id ? E : p) : [...b, E];
          await Ql.gmBroadcastFullState(O, E.id, "MACRO_OPEN"), await Ql.pushBoard(E, d == null ? void 0 : d.targetUserIds);
          return;
        }
        Et.boardShell.setBoard(E), await Et.boardShell.render(!0);
        return;
      }
      const r = $n();
      if (!r) {
        (j = ui.notifications) == null || j.warn(
          "No active board found. Open Board Forge Studio to import or create one."
        );
        return;
      }
      Et.boardShell.setBoard(r), await Et.boardShell.render(!0);
    },
    async toggleTracker() {
      if (Et)
        if (Et.trackerShell.rendered)
          await Et.trackerShell.close();
        else {
          const f = Kt(), d = $n();
          Et.trackerShell.setBoards(f, d == null ? void 0 : d.theme, d == null ? void 0 : d.customCssVars), await Et.trackerShell.render(!0);
        }
    },
    async openManager() {
      var f, d;
      if (kl) {
        if (!((f = game.user) != null && f.isGM)) {
          (d = ui.notifications) == null || d.warn("Only a GM can open Board Forge Studio.");
          return;
        }
        await kl.render({ force: !0 });
      }
    }
  });
});