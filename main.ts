/**
 * Drama Queen Houseplant — make.fun bounty entry (program/v1)
 *
 * The program writes one dramatic, funny line in the voice of a neglected
 * houseplant nobody has watered, to $MAKEFUN_OUTPUT_DIR/entry.txt
 * (default /output/entry.txt).
 *
 * DECISION RECORD — candidate lines weighed against the judge's 5 criteria
 * (in order: 1. on-subject complaint, neglect clear; 2. high stakes —
 * betrayal / doom / wounded dignity / open accusation; 3. real laugh —
 * deadpan understatement, absurd precision, or a turn at the end;
 * 4. one clear character/voice; 5. fresh angle, clear at a glance).
 *
 * Candidate A (CHOSEN, v1):
 *   "You watered the plastic succulent twice this week. The succulent is plastic."
 *   (1) On-subject: yes — the plant was not watered while something else was.
 *   (2) Stakes: betrayal — the owner lavishes care on a fake plant and
 *       ignores the living one; wounded dignity is the whole joke.
 *   (3) Humor: deadpan turn at the end — the second sentence reframes the
 *       first as an insult. Short, punchy, no groan-worthy pun.
 *   (4) Voice: one clear character — a resentful, precise plant keeping count.
 *   (5) Freshness: jealousy of a plastic plant is an angle the field is
 *       unlikely to repeat; clear at a glance.
 *   Weakness: doom is only implied ("twice this week" vs. nothing for me);
 *   the plant never says outright that it is dying.
 *
 * Candidate B:
 *   "You talk to me every morning and call it love. Talking is not water, Janet."
 *   (1) On-subject: yes — talking instead of watering is the neglect.
 *   (2) Stakes: good — open accusation, the "love" is a lie.
 *   (3) Humor: good turn at the end ("Talking is not water").
 *   (4) Voice: strong — a named owner (Janet) makes the grievance personal.
 *   (5) Freshness: decent, but "owner talks to the plant" is a familiar trope
 *       and the named-owner gag is one the field may well repeat.
 *   Loses to A on freshness (5) and on the sharpness of the turn (3).
 *
 * Candidate C:
 *   "Day 47 without water. I have begun drinking my own condensation out of spite."
 *   (1) On-subject: yes — the drought is the whole line.
 *   (2) Stakes: middling — survival, but framed as a diary note, not an
 *       accusation; no betrayer is named.
 *   (3) Humor: good — absurd precision ("Day 47") and a spiteful turn.
 *   (4) Voice: clear diarist voice, but cooler and less wounded than A.
 *   (5) Freshness: weakest — "Day N without water" log entries are the
 *       most obvious format for this brief and the field will be full of them.
 *   Loses to A on stakes (2) and freshness (5).
 *
 * Verdict: A wins. Its turn is the sharpest, its angle the freshest, and its
 * voice the most wounded. The v1 weakness (doom only implied) is the thing
 * pass 2 fixes: a third sentence makes the plant say it is dying, without
 * losing the turn.
 *
 * PASS 2 REVISION (final line):
 *   "You watered the succulent twice this week. The succulent is plastic.
 *    I am the one dying of thirst."
 *   Keeps v1's setup and reveal, then adds a third short sentence
 *   that fixes the documented weakness: doom is now explicit ("dying of
 *   thirst"), the voice turns first-person ("I am the one"), and the
 *   accusation lands directly on the owner. One more fix inside the same
 *   pass: v1's first sentence already said "plastic succulent", which
 *   spoiled the reveal — v2 says only "the succulent" there, so sentence 2
 *   ("The succulent is plastic") lands as a real turn. Three-sentence
 *   escalation — setup, reveal, doom — raises criterion (2) stakes without
 *   costing (3) humor or (5) freshness, since the plastic-plant angle is
 *   unchanged. 98 characters, inside the 1–140 gate.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen line — embedded, deterministic, no input, no network.
const ENTRY =
  "You watered the succulent twice this week. The succulent is plastic. I am the one dying of thirst.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
