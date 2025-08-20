DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Public read access to amar'
  ) THEN
    CREATE POLICY "Public read access to amar"
    ON storage.objects
    FOR SELECT
    TO public
    USING (bucket_id = 'amar');
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Authenticated users can upload to amar'
  ) THEN
    CREATE POLICY "Authenticated users can upload to amar"
    ON storage.objects
    FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'amar');
  END IF;
END $$;