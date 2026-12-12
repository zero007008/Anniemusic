CREATE TABLE IF NOT EXISTS trending_tracks (
  track_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT,
  duration TEXT,
  thumbnail TEXT,
  source_url TEXT,
  position INTEGER NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_trending_position ON trending_tracks(position);
CREATE TABLE IF NOT EXISTS refresh_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  refreshed_at TEXT,
  track_count INTEGER NOT NULL DEFAULT 0,
  last_error TEXT
);
INSERT OR IGNORE INTO refresh_state (id, track_count) VALUES (1, 0);

CREATE TABLE IF NOT EXISTS search_results (
  query TEXT NOT NULL,
  track_id TEXT NOT NULL,
  title TEXT NOT NULL,
  artist TEXT,
  duration TEXT,
  thumbnail TEXT,
  source_url TEXT,
  searched_at TEXT NOT NULL,
  PRIMARY KEY (query, track_id)
);
CREATE INDEX IF NOT EXISTS idx_search_results_time ON search_results(searched_at DESC);
