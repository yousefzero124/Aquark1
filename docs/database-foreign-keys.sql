-- عقارك: علاقات المفاتيح الأجنبية (FK) على PostgreSQL / Neon
-- شغّله في Neon ← SQL Editor. آمن لو اشتغل أكتر من مرة (بيضيف القيد لو مش موجود بس).
-- نفس العلاقات المعرّفة في server/store.js (RELATIONS).
-- ملحوظة: moderation و favorites.listing_id مستثنيين عمدًا
-- لأنهم بيشيروا لإعلانات تجريبية مش متسجلة في قاعدة البيانات.

DO $$
DECLARE
  r record;
  cname text;
BEGIN
  FOR r IN
    SELECT * FROM (VALUES
      ('listings',        'owner_id',        'users',         'id',    'CASCADE'),
      ('favorites',       'user_id',         'users',         'id',    'CASCADE'),
      ('notifications',   'user_id',         'users',         'id',    'CASCADE'),
      ('notifications',   'listing_id',      'listings',      'id',    'SET NULL'),
      ('conversations',   'listing_id',      'listings',      'id',    'CASCADE'),
      ('conversations',   'buyer_id',        'users',         'id',    'CASCADE'),
      ('conversations',   'seller_id',       'users',         'id',    'CASCADE'),
      ('messages',        'conversation_id', 'conversations', 'id',    'CASCADE'),
      ('messages',        'sender_id',       'users',         'id',    'CASCADE'),
      ('saved_searches',  'user_id',         'users',         'id',    'CASCADE'),
      ('password_resets', 'email',           'users',         'email', 'CASCADE'),
      ('listing_media',   'listing_id',      'listings',      'id',    'CASCADE'),
      ('price_history',   'listing_id',      'listings',      'id',    'CASCADE')
    ) AS x(tbl, col, reftbl, refcol, ondel)
  LOOP
    cname := r.tbl || '_' || r.col || '_fkey';
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = cname AND conrelid = r.tbl::regclass) THEN
      EXECUTE format(
        'ALTER TABLE %I ADD CONSTRAINT %I FOREIGN KEY (%I) REFERENCES %I (%I) ON DELETE %s NOT VALID',
        r.tbl, cname, r.col, r.reftbl, r.refcol, r.ondel
      );
    END IF;
    BEGIN
      EXECUTE format('ALTER TABLE %I VALIDATE CONSTRAINT %I', r.tbl, cname);
    EXCEPTION WHEN OTHERS THEN
      RAISE NOTICE '% added but old rows not validated: %', cname, SQLERRM;
    END;
  END LOOP;
END $$;

-- فهارس لأعمدة الـ FK اللي كانت من غير فهرس
CREATE INDEX IF NOT EXISTS conversations_listing_id_fk_idx ON conversations (listing_id);
CREATE INDEX IF NOT EXISTS messages_sender_id_fk_idx ON messages (sender_id);

-- للتأكد بعد التشغيل:
-- SELECT conrelid::regclass AS "table", conname, pg_get_constraintdef(oid) AS definition
-- FROM pg_constraint WHERE contype = 'f' ORDER BY 1, 2;
