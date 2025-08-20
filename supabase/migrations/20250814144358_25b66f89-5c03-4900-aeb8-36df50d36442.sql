-- Create storage buckets for each folder
INSERT INTO storage.buckets (id, name, public) VALUES 
('sarvesh', 'sarvesh', true),
('aravind', 'aravind', true),
('muthu', 'muthu', true),
('rithesh', 'rithesh', true),
('Amar','Amar',true);
ON CONFLICT (id) DO NOTHING;

-- Storage policies for public download access
CREATE POLICY "Public can view all files" 
ON storage.objects 
FOR SELECT 
USING (bucket_id IN ('sarvesh', 'aravind', 'muthu', 'rithesh','Amar'));

-- Storage policies for authenticated upload only
CREATE POLICY "Authenticated users can upload to sarvesh" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'sarvesh' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can upload to aravind" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'aravind' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can upload to muthu" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'muthu' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can upload to rithesh" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'rithesh' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can upload to Amar" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'Amar' AND auth.uid() IS NOT NULL);

-- Storage policies for authenticated users to manage their uploads
CREATE POLICY "Authenticated users can update their uploads" 
ON storage.objects 
FOR UPDATE 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete their uploads" 
ON storage.objects 
FOR DELETE 
USING (auth.uid() IS NOT NULL);