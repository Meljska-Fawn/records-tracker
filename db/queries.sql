-- SQLite has no stored procedures, so these are the named, parameterized
-- statements the service layer will run in their place. @params are bound
-- from C# (never concatenated into the SQL).

-- GetAllRequests
SELECT Id, RequesterName, PatientReference, Status, CreatedAt
FROM RecordRequests
ORDER BY Id;

-- GetRequestById (@Id)
SELECT Id, RequesterName, PatientReference, Status, CreatedAt
FROM RecordRequests
WHERE Id = @Id;

-- CreateRequest (@RequesterName, @PatientReference)
-- Returns the new row; Status and CreatedAt come from the column defaults.
INSERT INTO RecordRequests (RequesterName, PatientReference)
VALUES (@RequesterName, @PatientReference)
RETURNING Id, RequesterName, PatientReference, Status, CreatedAt;

-- AdvanceRequest (@Id, @Status, @Previous)
-- The status rule (Received -> InReview -> Completed, no advancing past
-- Completed) lives in RecordRequest.AdvanceStatus(), not here. The service
-- loads the row, advances it in C#, then saves the new status. "Status =
-- @Previous" fails the update (0 rows) if someone else changed it meanwhile.
UPDATE RecordRequests
SET Status = @Status
WHERE Id = @Id AND Status = @Previous;
