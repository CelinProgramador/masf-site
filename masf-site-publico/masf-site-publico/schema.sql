-- Cole isto no SQL Editor do Neon e clique em Run (uma vez só).
CREATE TABLE IF NOT EXISTS quote_requests (
  id SERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  service TEXT,
  city TEXT,
  event_date DATE,
  participants INT,
  estimate TEXT,
  message TEXT,
  status TEXT DEFAULT 'novo'
);
