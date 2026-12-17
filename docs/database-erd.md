# عقارك — مخطط قاعدة البيانات (ERD)

العلاقات بين الجداول. الأساسية منها مفروضة بـ **Foreign Keys** حقيقية في PostgreSQL
(معرّفة في `server/store.js` جوّه `RELATIONS`)، ما عدا `moderation` و`favorites.listing_id`
لأنهم ممكن يشيروا لإعلانات تجريبية مش متسجلة في قاعدة البيانات.

- النسخة المصوّرة: [database-erd.svg](database-erd.svg)
- الكود ده بيرسم تلقائيًا على GitHub.

```mermaid
erDiagram
  USERS ||--o{ LISTINGS : owns
  USERS ||--o{ FAVORITES : saves
  LISTINGS ||--o{ FAVORITES : saved-in
  LISTINGS ||--o{ PRICE_HISTORY : price-changes
  LISTINGS ||--o| MODERATION : moderated
  LISTINGS ||--o{ LISTING_MEDIA : photos-360
  USERS ||--o{ NOTIFICATIONS : receives
  LISTINGS ||--o{ NOTIFICATIONS : about
  LISTINGS ||--o{ CONVERSATIONS : discussed-in
  USERS ||--o{ CONVERSATIONS : buyer
  USERS ||--o{ CONVERSATIONS : seller
  CONVERSATIONS ||--o{ MESSAGES : contains
  USERS ||--o{ MESSAGES : sends
  USERS ||--o{ SAVED_SEARCHES : saves
  USERS ||--o| PASSWORD_RESETS : reset-email

  USERS {
    text id PK
    text name
    text email UK
    text role
    text provider
    text picture
    text phone
    jsonb prefs
    text pass_hash
    timestamptz created_at
  }
  PASSWORD_RESETS {
    text email PK
    text code_hash
    timestamptz expires_at
    int attempts
  }
  LISTINGS {
    text id PK
    text owner_id FK
    text purpose
    text type
    text city
    text title
    bigint price
    int size
    int beds
    int baths
    bool sold
    timestamptz sold_at
    timestamptz created_at
  }
  LISTING_MEDIA {
    text listing_id PK
    text slot PK
    text mime
    text data
  }
  PRICE_HISTORY {
    text id PK
    text listing_id FK
    bigint price
    timestamptz created_at
  }
  MODERATION {
    text listing_id PK
    bool hidden
    bool featured
    bool verified
    bool sold
  }
  FAVORITES {
    text user_id PK
    text listing_id PK
    timestamptz created_at
  }
  NOTIFICATIONS {
    text id PK
    text user_id FK
    text kind
    jsonb vars
    text listing_id FK
    bool is_read
  }
  CONVERSATIONS {
    text id PK
    text listing_id FK
    text buyer_id FK
    text seller_id FK
    jsonb listing_title
    text last_body
    timestamptz last_at
  }
  MESSAGES {
    text id PK
    text conversation_id FK
    text sender_id FK
    text body
    timestamptz created_at
  }
  SAVED_SEARCHES {
    text id PK
    text user_id FK
    text name
    jsonb criteria
  }
  RATE_LIMITS {
    text key PK
    int n
    bigint reset_at
  }
```
