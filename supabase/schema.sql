-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  is_pro BOOLEAN DEFAULT false,
  stripe_customer_id TEXT
);

-- Inventory table
CREATE TABLE inventory (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  sku TEXT,
  name TEXT,
  current_stock INTEGER,
  unit_cost DECIMAL(10,2),
  min_threshold INTEGER
);

-- Sales history table
CREATE TABLE sales_history (
  id BIGSERIAL PRIMARY KEY,
  item_id BIGINT REFERENCES inventory(id),
  quantity_sold INTEGER,
  date DATE,
  sale_price DECIMAL(10,2)
);

-- Enable Row Level Security
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_history ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage their own inventory" 
  ON inventory FOR ALL 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own sales" 
  ON sales_history FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM inventory 
      WHERE inventory.id = sales_history.item_id 
      AND inventory.user_id = auth.uid()
    )
  );

-- Function to handle new user signups
CREATE OR REPLACE FUNCTION handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function after a user signs up
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Create storage bucket for product images (if not exists)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for product-images bucket
CREATE POLICY "Authenticated users can upload images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Public can view images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'product-images');
