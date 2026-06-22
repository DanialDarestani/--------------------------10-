# SECURITY SPECIFICATION (FIRESTORE)

## Data Invariants
1. `assessments`: Submissions contain user names and phone numbers. Anyone can submit (Create), but the collection strictly forbids reading, updating, or deleting submissions by any client device (`allow read, update, delete: if false`).
2. `bookings`: Consultations contain scheduled callbacks with names and contact details. Security parameters require strict write-only constraints (`allow create: if true` under validation, `allow read, update, delete: if false`).
3. `sessions`: Individual visitor session tracking records. Writes/updates are authorised when checking sessionId, keeping scroll percentage strictly within 0-100. Listing of overall sessions is closed (`allow list: if false`), other reads are limited specifically.
4. `analytics_summary`: Unified central KPI document `global` accumulating increments. Read is open to the public so they can inspect averaged metrics on-panel, but updates must strictly adhere to the white-listed math fields list via atomic increment constraints.

## Verification Payloads ("Dirty Dozen")
All of these payloads MUST trigger `PERMISSION_DENIED`:

### 1. Arbitrary Read (assessments)
* **Goal**: Read another visitor's private contact phone number.
* **Result**: Perm denied (`allow read: if false`).

### 2. Arbitrary Read (bookings)
* **Goal**: Read callbacks to harvest client lists.
* **Result**: Perm denied (`allow read: if false`).

### 3. Missing Fields in Create (assessments)
* **Payload**: `{"phone": "09121111111"}` (missing `fullName`, `currentLevel`, `targetScore`, `submittedAt`).
* **Result**: Rejected by `isValidAssessment`.

### 4. Overly Long Names (assessments / bookings)
* **Payload**: `{"fullName": "A".repeat(500), "phone": "0912", ...}`
* **Result**: Rejected by `.fullName.size() <= 150` constraint.

### 5. Spoofed Server Timestamps (assessments)
* **Payload**: Send a static tomorrow timestamp `{"submittedAt": Timestamp(2027, 12, 1)}` instead of `request.time`.
* **Result**: Rejected by `data.submittedAt == request.time`.

### 6. Illegal SQL/XSS/Command Characters in Document ID
* **Goal**: Write with document ID `assessment_id_with_$_or_&_or_?`.
* **Result**: Rejected by `isValidId()`.

### 7. Overly Large Document ID
* **Goal**: Write with index document ID matching 10KB.
* **Result**: Rejected by `isValidId()` (size <= 128).

### 8. Shadow Update Attack
* **Goal**: Write `{"fullName": "Ali", "phone": "0912", "isAdminPrivilege": true, ...}`
* **Result**: Rejected because fields must strictly match parameters validated in `isValidAssessment()`.

### 9. Mutating Existing Submission (assessments)
* **Goal**: Overwrite a target assessment ID.
* **Result**: Rejected because `allow update: if false`.

### 10. Deleting an Assessment
* **Goal**: Wipe database records.
* **Result**: Rejected because `allow delete: if false`.

### 11. Fake Summary Hijack (analytics_summary)
* **Payload**: Write a negative `totalSessions: -100` count or inject a string `scrollDepthSum: "heavy_attack"`.
* **Result**: Rejected by the `isValidSummary` type and floor restrictions.

### 12. Mass Session Listing
* **Goal**: Read all session tracking logs via list action.
* **Result**: Rejected because `allow list: if false` on `sessions`.
