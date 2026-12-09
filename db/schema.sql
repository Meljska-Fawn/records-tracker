-- Records request table. Status mirrors the RequestStatus enum:
-- 0 = Received, 1 = InReview, 2 = Completed.
CREATE TABLE IF NOT EXISTS RecordRequests (
    Id               INTEGER PRIMARY KEY AUTOINCREMENT,
    RequesterName    TEXT    NOT NULL,
    PatientReference TEXT    NOT NULL, -- fake IDs only
    Status           INTEGER NOT NULL DEFAULT 0 CHECK (Status BETWEEN 0 AND 2),
    CreatedAt        TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) -- UTC, ISO 8601
);

CREATE INDEX IF NOT EXISTS IX_RecordRequests_Status ON RecordRequests (Status);
