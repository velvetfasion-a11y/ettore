CREATE TABLE IF NOT EXISTS fulfil_orders (
  session_id TEXT PRIMARY KEY,
  status TEXT NOT NULL,              -- processing | printify_draft | sent_to_production | manual_only | dry_run | failed
  event_type TEXT,
  printify_order_id TEXT,
  items TEXT,
  unmapped TEXT,
  error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Printify stock cache (key 'printify') and the last stock alert sent (key 'last_alert').
CREATE TABLE IF NOT EXISTS stock_cache (key TEXT PRIMARY KEY, value TEXT, updated_ms INTEGER);
