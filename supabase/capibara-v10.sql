-- Execute once in SQL Editor, after exporting the original row.
BEGIN;
CREATE TABLE IF NOT EXISTS public.portfolio_private (
 id bigint PRIMARY KEY CHECK(id=1), data jsonb NOT NULL CHECK(jsonb_typeof(data)='object'), revision bigint NOT NULL DEFAULT 0
);
ALTER TABLE public.portfolio_private ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.portfolio_private FROM PUBLIC, anon, authenticated;
-- No direct access: authenticated administrator uses guarded RPCs.
CREATE OR REPLACE FUNCTION public.capibara_public_json(v jsonb) RETURNS jsonb
LANGUAGE plpgsql IMMUTABLE SET search_path=pg_catalog AS $$
DECLARE k text; x jsonb; outv jsonb;
BEGIN
 IF jsonb_typeof(v)='object' THEN
  IF v->'visible'='false'::jsonb THEN RETURN '{"visible":false}'::jsonb; END IF;
  outv='{}'::jsonb;
  FOR k,x IN SELECT key,value FROM jsonb_each(v) LOOP
   IF left(k,4) <> '_cms' THEN outv=outv||jsonb_build_object(k,public.capibara_public_json(x)); END IF;
  END LOOP;
  RETURN outv;
 ELSIF jsonb_typeof(v)='array' THEN
  SELECT coalesce(jsonb_agg(public.capibara_public_json(value) ORDER BY ord),'[]'::jsonb) INTO outv FROM jsonb_array_elements(v) WITH ORDINALITY AS a(value,ord) WHERE (value->'visible') IS DISTINCT FROM 'false'::jsonb;
  RETURN outv;
 END IF;
 RETURN v;
END $$;
REVOKE ALL ON FUNCTION public.capibara_public_json(jsonb) FROM PUBLIC, anon, authenticated;
INSERT INTO public.portfolio_private(id,data) SELECT id,data FROM public.portfolio WHERE id=1 ON CONFLICT(id) DO NOTHING;
DO $$ BEGIN IF NOT EXISTS(SELECT 1 FROM public.portfolio_private WHERE id=1) THEN RAISE EXCEPTION 'Inicializa primero la fila 1 de V9'; END IF; END $$;
UPDATE public.portfolio p SET data=public.capibara_public_json(d.data),updated_at=now() FROM public.portfolio_private d WHERE p.id=d.id;
REVOKE INSERT,UPDATE,DELETE,TRUNCATE ON public.portfolio FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.capibara_read_private() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE result jsonb;
BEGIN
 IF auth.uid() IS DISTINCT FROM '48b7eb36-dd0a-4eac-9d2c-add417cfdfb7'::uuid THEN RAISE EXCEPTION 'No autorizado' USING ERRCODE='42501'; END IF;
 SELECT jsonb_build_object('data',data,'revision',revision) INTO result FROM public.portfolio_private WHERE id=1;
 RETURN result;
END $$;
CREATE OR REPLACE FUNCTION public.capibara_save(p_data jsonb,p_revision bigint) RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE next_revision bigint;
BEGIN
 IF auth.uid() IS DISTINCT FROM '48b7eb36-dd0a-4eac-9d2c-add417cfdfb7'::uuid THEN RAISE EXCEPTION 'No autorizado' USING ERRCODE='42501'; END IF;
 IF jsonb_typeof(p_data) IS DISTINCT FROM 'object' OR pg_column_size(p_data)>10485760 THEN RAISE EXCEPTION 'Contenido inválido o demasiado grande'; END IF;
 UPDATE public.portfolio_private SET data=p_data,revision=revision+1 WHERE id=1 AND revision=p_revision RETURNING revision INTO next_revision;
 IF NOT FOUND THEN RAISE EXCEPTION 'Conflicto de edición: exporta tus cambios y recarga' USING ERRCODE='40001'; END IF;
 UPDATE public.portfolio SET data=public.capibara_public_json(p_data),updated_at=now() WHERE id=1;
 IF NOT FOUND THEN RAISE EXCEPTION 'Falta fila pública'; END IF;
 RETURN next_revision;
END $$;
REVOKE ALL ON FUNCTION public.capibara_read_private() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.capibara_save(jsonb,bigint) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.capibara_read_private() TO authenticated;
GRANT EXECUTE ON FUNCTION public.capibara_save(jsonb,bigint) TO authenticated;
INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types) VALUES('portfolio-media','portfolio-media',true,5242880,ARRAY['image/jpeg','image/png','image/webp','image/avif','image/gif']) ON CONFLICT(id) DO NOTHING;
DROP POLICY IF EXISTS capibara_media_insert ON storage.objects;
CREATE POLICY capibara_media_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK(bucket_id='portfolio-media' AND auth.uid()='48b7eb36-dd0a-4eac-9d2c-add417cfdfb7'::uuid AND (storage.foldername(name))[1]=auth.uid()::text);
DROP POLICY IF EXISTS capibara_media_list ON storage.objects;
CREATE POLICY capibara_media_list ON storage.objects FOR SELECT TO authenticated USING(bucket_id='portfolio-media' AND auth.uid()='48b7eb36-dd0a-4eac-9d2c-add417cfdfb7'::uuid);
COMMIT;
