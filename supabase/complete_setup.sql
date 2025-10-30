-- Complete SQL setup for Food Analysis App
-- Run this in your self-hosted Supabase SQL Editor

-- 1. Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- 2. Create function to handle new user signups
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'name', new.email)
  );
  RETURN new;
END;
$$;

-- 3. Create trigger for new user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. Create foods table
CREATE TABLE IF NOT EXISTS public.foods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text,
  nutrition jsonb,
  benefits text,
  risks text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.foods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view foods"
  ON public.foods FOR SELECT
  TO authenticated, anon
  USING (true);

-- 5. Create user_inputs table
CREATE TABLE IF NOT EXISTS public.user_inputs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  food_id uuid REFERENCES public.foods(id) ON DELETE SET NULL,
  health_condition text,
  image_url text,
  ai_analysis jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.user_inputs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own inputs"
  ON public.user_inputs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own inputs"
  ON public.user_inputs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own inputs"
  ON public.user_inputs FOR UPDATE
  USING (auth.uid() = user_id);

-- 6. Insert sample food data
INSERT INTO public.foods (name, description, nutrition, benefits, risks) VALUES
  ('Apple', 'A sweet, crunchy fruit', 
   '{"calories": 95, "carbs": "25g", "fiber": "4g", "sugar": "19g", "vitamin_c": "14%"}',
   'Rich in fiber, supports heart health, may help with weight loss',
   'High sugar content may affect blood sugar levels'),
  
  ('Banana', 'A soft, sweet tropical fruit',
   '{"calories": 105, "carbs": "27g", "fiber": "3g", "sugar": "14g", "potassium": "12%"}',
   'Good source of potassium, supports digestion, provides quick energy',
   'High in natural sugars, may not be suitable for low-carb diets'),
  
  ('Chicken Breast', 'Lean protein source',
   '{"calories": 165, "protein": "31g", "fat": "3.6g", "carbs": "0g"}',
   'High in protein, low in fat, supports muscle growth',
   'May contain antibiotics if not organic, high sodium if processed'),
  
  ('Broccoli', 'Green cruciferous vegetable',
   '{"calories": 55, "protein": "4g", "fiber": "5g", "vitamin_c": "135%", "vitamin_k": "116%"}',
   'Rich in vitamins and minerals, anti-inflammatory properties, supports immune system',
   'May cause gas or bloating in some people'),
  
  ('Salmon', 'Fatty fish rich in omega-3',
   '{"calories": 206, "protein": "22g", "fat": "13g", "omega_3": "2.3g"}',
   'Excellent source of omega-3 fatty acids, supports heart and brain health',
   'May contain mercury, expensive, not suitable for fish allergies')
ON CONFLICT (name) DO NOTHING;

-- 7. Create storage bucket for food images
INSERT INTO storage.buckets (id, name, public)
VALUES ('food-images', 'food-images', true)
ON CONFLICT (id) DO NOTHING;

-- 8. Create storage policies (allow guest uploads)
-- Drop existing policies if any
DROP POLICY IF EXISTS "Anyone can view food images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload food images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can update food images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can delete food images" ON storage.objects;

-- Create new policies with proper permissions for both authenticated and anonymous users
CREATE POLICY "Anyone can view food images"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'food-images');

CREATE POLICY "Anyone can upload food images"
  ON storage.objects FOR INSERT
  TO public
  WITH CHECK (bucket_id = 'food-images');

CREATE POLICY "Anyone can update food images"
  ON storage.objects FOR UPDATE
  TO public
  USING (bucket_id = 'food-images');

-- Complete! Your database is ready to use.
