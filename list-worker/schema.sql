CREATE TABLE IF NOT EXISTS list_signups (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,            -- lower-cased
  token TEXT NOT NULL UNIQUE,            -- unsubscribe token
  consent_text TEXT,
  source TEXT,
  created_at TEXT NOT NULL,
  unsubscribed_at TEXT,
  resubscribed_at TEXT,
  welcome_status TEXT NOT NULL DEFAULT 'pending',  -- pending | sending | sent | failed
  welcome_attempts INTEGER NOT NULL DEFAULT 0,
  welcome_sent_at TEXT,
  last_error TEXT
);
CREATE INDEX IF NOT EXISTS list_signups_pending ON list_signups (welcome_status, created_at);

-- Added 10 Dec 2026: welcome sequence steps 2 and 3, and migration marker
ALTER TABLE list_signups ADD COLUMN email2_status TEXT NOT NULL DEFAULT 'pending';   -- pending | sending | sent | failed | skipped
ALTER TABLE list_signups ADD COLUMN email2_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE list_signups ADD COLUMN email2_sent_at TEXT;
ALTER TABLE list_signups ADD COLUMN email3_status TEXT NOT NULL DEFAULT 'pending';
ALTER TABLE list_signups ADD COLUMN email3_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE list_signups ADD COLUMN email3_sent_at TEXT;
ALTER TABLE list_signups ADD COLUMN imported_from TEXT;   -- e.g. firestore:rense-shop/waitlist

-- Added 11 Dec 2026: opaque checkout reference (returned once to the joining browser; used by ettore-mail's abandoned-checkout reminder)
ALTER TABLE list_signups ADD COLUMN ref TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS list_signups_ref ON list_signups (ref);
