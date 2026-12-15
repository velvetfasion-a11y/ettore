-- Shared D1 "ettore-fulfil". This worker owns these two tables.
CREATE TABLE IF NOT EXISTS mail_orders (
  session_id TEXT PRIMARY KEY,        -- Stripe Checkout Session id (same as fulfil_orders.session_id)
  payment_intent TEXT,
  email TEXT,
  order_json TEXT,                    -- the order model used to render every later email
  created_at TEXT, shipped_at TEXT, delivered_at TEXT,
  refunded_cents INTEGER DEFAULT 0,
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS mail_orders_pi ON mail_orders(payment_intent);
CREATE INDEX IF NOT EXISTS mail_orders_email ON mail_orders(email);
CREATE TABLE IF NOT EXISTS mail_log (
  key TEXT PRIMARY KEY,               -- "<kind>:<session>[:<extra>]" = one email, idempotent
  kind TEXT, session_id TEXT, to_email TEXT,
  status TEXT,                        -- pending | sending | sent | failed | skipped
  attempts INTEGER DEFAULT 0,
  ctx TEXT, resend_id TEXT, error TEXT,
  created_at TEXT, sent_at TEXT, updated_at TEXT
);
CREATE INDEX IF NOT EXISTS mail_log_status ON mail_log(status, created_at);
-- Withdrawal statements from ettorehouse.com/withdraw/ (EU Directive 2023/2673)
CREATE TABLE IF NOT EXISTS withdrawals (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  order_ref TEXT NOT NULL,
  items TEXT,
  submitted_at TEXT NOT NULL,   -- date and time of submission (UTC), shown to the customer in Stockholm time
  ack_status TEXT,              -- result of the acknowledgement email to the customer
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS withdrawals_email ON withdrawals(email, created_at);

-- Site error reports and server alerts: only for rate limiting (hashed IP and message, no personal data). Rows older than a day are deleted by the cron.
CREATE TABLE IF NOT EXISTS error_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT,
  ip_hash TEXT,
  msg_hash TEXT,
  created_at TEXT
);
CREATE INDEX IF NOT EXISTS error_reports_time ON error_reports(created_at);
