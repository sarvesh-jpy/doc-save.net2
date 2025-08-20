-- Create profiles table for user information
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
  

-- RLS policies for profiles
CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create storage buckets for each folder
INSERT INTO storage.buckets (id, name, public) VALUES 
('sarvesh', 'sarvesh', true),
('aravind', 'aravind', true),
('muthu', 'muthu', true),
('rithesh', 'rithesh', true),
('Amar','Amar',true);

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

-- Function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, full_name)
  VALUES (
    NEW.id, 
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')
  );
  RETURN NEW;
END;
$$;

-- Trigger to create profile when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();