# Security, Privacy & Compliance Architecture

## 1. Regulatory Compliance Standards

The system is designed to adhere strictly to healthcare privacy standards:

- **HIPAA (Health Insurance Portability and Accountability Act)**: Enforces technical, administrative, and physical safeguards for Protected Health Information (PHI).
- **GDPR (General Data Protection Regulation)**: Enforces right to data portability, right to erasure ("Right to be Forgotten"), explicit consent mechanisms, and localized data residency.

---

## 2. Technical Security Safeguards

### 2.1 Encryption Standards
- **Data in Transit**: Mandatory **TLS 1.3** encryption for all REST, GraphQL, and WebSocket endpoints. HTTP traffic is automatically redirected to HTTPS with HSTS (`Strict-Transport-Security`).
- **Data at Rest**:
  - MongoDB database files encrypted using **AES-256-CBC**.
  - Sensitive PHI fields (`patientName`, `patientDOB`, `rawReportText`) are encrypted using **AES-256-GCM** before writing to MongoDB.
  - Uploaded report files in object storage are encrypted at rest with server-side encryption keys managed via KMS.

---

### 2.2 Authentication & Session Security
- **OAuth2 / OpenID Connect Framework**: Token-based authentication using short-lived RS256-signed JWT access tokens (15-minute expiration).
- **HTTP-Only Refresh Tokens**: Long-lived refresh tokens stored in HTTP-Only, SameSite=Strict, Secure cookies with token rotation.
- **Password Security**: Passwords hashed using **argon2id** (or bcrypt with work factor 12+).

---

### 2.3 Role-Based Access Control (RBAC) & Scope Matrix
```typescript
export enum UserRole {
  GUEST = 'guest',
  USER = 'user',
  CLINICIAN = 'clinician',
  ADMIN = 'admin'
}
```
All API routes enforce explicit middleware verification: `requireRole([UserRole.ADMIN])` or `requireTenantAccess()`.

---

### 2.4 Data Sanitization & Input Validation
- **Zero Logged PHI**: Application logs (Winston / Morgan) are strictly stripped of PHI, passwords, auth tokens, and report text.
- **Strict Input Validation**: Every request payload is sanitized and validated using **Zod** schemas.
- **File Upload Security**:
  - Strict MIME-type checking and magic-byte inspection (disallowing executable uploads).
  - Automated virus/malware scanning.
  - Uploaded files renamed with cryptographic UUIDs and stored outside web root.

---

## 3. Immutable HIPAA Audit Logging

Every read, edit, upload, or deletion of PHI triggers an immutable audit log record:

```typescript
// Sample Audit Log Schema Payload
{
  "tenantId": "tenant_123",
  "userId": "usr_987654321",
  "action": "READ_PATIENT_REPORT",
  "resource": "medicalReports",
  "resourceId": "rep_456789123",
  "ipAddress": "192.168.1.50",
  "userAgent": "Mozilla/5.0...",
  "timestamp": "2026-08-11T03:45:00.000Z",
  "details": { "accessReason": "Patient dashboard view" }
}
```

Audit logs are stored in append-only collections and archived for 7 years to meet compliance regulations.
