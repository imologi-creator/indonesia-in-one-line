// Indonesia in one line: the line that makes a first-timer want to book a ticket.
// Writes the one line to /output/entry.txt (max 280 characters).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Wake up to mist over Bromo, eat rendang still warm from a Padang stall, then watch the sun drop into the sea at Uluwatu \u2014 Indonesia is not a trip, it is the one you will measure every other trip against.";

mkdirSync("/output", { recursive: true });
chmodSync("/output", 0o755);
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
chmodSync("/output/entry.txt", 0o644);
