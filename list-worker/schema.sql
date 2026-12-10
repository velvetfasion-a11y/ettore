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
