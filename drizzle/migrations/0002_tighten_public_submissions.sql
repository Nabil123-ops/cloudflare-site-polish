DROP POLICY "Anyone adds review" ON public.reviews;
CREATE POLICY "Anyone adds valid review" ON public.reviews FOR INSERT TO anon, authenticated
WITH CHECK (char_length(btrim(name)) BETWEEN 1 AND 80 AND char_length(btrim(comment)) BETWEEN 1 AND 1000 AND stars BETWEEN 1 AND 5);

DROP POLICY "Anyone sends quote" ON public.quotes;
CREATE POLICY "Anyone sends valid quote" ON public.quotes FOR INSERT TO anon, authenticated
WITH CHECK (char_length(btrim(name)) BETWEEN 1 AND 120 AND char_length(btrim(phone)) BETWEEN 3 AND 40 AND char_length(btrim(message)) BETWEEN 1 AND 2000 AND (email IS NULL OR email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'));

DROP POLICY "Anyone uploads booking images" ON storage.objects;
CREATE POLICY "Anyone uploads booking images to bookings folder" ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'booking-images' AND (storage.foldername(name))[1] = 'bookings' AND name ~ '^bookings/[0-9]{13}-[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif|heic)$');