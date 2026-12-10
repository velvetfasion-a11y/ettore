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
