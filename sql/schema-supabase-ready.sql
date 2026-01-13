-- ============================================================================
-- OPTIMIZED BIOCHAR DATABASE SCHEMA FOR SUPABASE
-- ============================================================================

-- ============================================================================
-- 1️⃣ DATA SOURCE TABLE
-- ============================================================================
CREATE TABLE public.data_source (
  source_id SERIAL PRIMARY KEY,
  source_title TEXT NOT NULL,
  authors TEXT,
  year INT,
  journal TEXT,
  doi TEXT,
  notes TEXT,
  
  -- Audit fields
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  
  -- Full-text search
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector('english', 
      coalesce(source_title, '') || ' ' || 
      coalesce(authors, '') || ' ' || 
      coalesce(journal, '') || ' ' || 
      coalesce(notes, '')
    )
  ) STORED
);

-- Indexes
CREATE INDEX idx_data_source_year ON public.data_source(year);
CREATE INDEX idx_data_source_search ON public.data_source USING GIN(search_vector);
CREATE INDEX idx_data_source_deleted_at ON public.data_source(deleted_at) WHERE deleted_at IS NULL;

-- ============================================================================
-- 2️⃣ FEEDSTOCK (BIOMASS) TABLE
-- ============================================================================
CREATE TABLE public.feedstock (
  feedstock_id SERIAL PRIMARY KEY,
  feedstock_name TEXT NOT NULL,
  species TEXT,
  feedstock_type TEXT,
  pretreatment TEXT,
  
  -- Biomass composition (proximate analysis)
  moisture_percent NUMERIC,
  ash_percent NUMERIC,
  volatile_matter_percent NUMERIC,
  fixed_carbon_percent NUMERIC,
  
  -- Ultimate analysis (elemental composition)
  carbon_percent NUMERIC,
  hydrogen_percent NUMERIC,
  oxygen_percent NUMERIC,
  nitrogen_percent NUMERIC,
  
  -- Physical properties
  particle_size_mm NUMERIC,
  
  -- Biomass composition (lignocellulosic components)
  cellulose_percent NUMERIC,
  hemicellulose_percent NUMERIC,
  lignin_percent NUMERIC,
  extractives_percent NUMERIC,
  
  notes TEXT,
  
  -- Audit fields
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  
  -- Full-text search
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector('english', 
      coalesce(feedstock_name, '') || ' ' || 
      coalesce(species, '') || ' ' || 
      coalesce(feedstock_type, '') || ' ' || 
      coalesce(notes, '')
    )
  ) STORED,
  
  -- Constraints
  -- Note: No unique constraint - same feedstock can have different measured values across studies
  CONSTRAINT check_moisture_range CHECK (moisture_percent BETWEEN 0 AND 100 OR moisture_percent IS NULL),
  CONSTRAINT check_ash_range CHECK (ash_percent BETWEEN 0 AND 100 OR ash_percent IS NULL),
  CONSTRAINT check_vm_range CHECK (volatile_matter_percent BETWEEN 0 AND 100 OR volatile_matter_percent IS NULL),
  CONSTRAINT check_fc_range CHECK (fixed_carbon_percent BETWEEN 0 AND 100 OR fixed_carbon_percent IS NULL),
  CONSTRAINT check_carbon_range CHECK (carbon_percent BETWEEN 0 AND 100 OR carbon_percent IS NULL),
  CONSTRAINT check_hydrogen_range CHECK (hydrogen_percent BETWEEN 0 AND 100 OR hydrogen_percent IS NULL),
  CONSTRAINT check_oxygen_range CHECK (oxygen_percent BETWEEN 0 AND 100 OR oxygen_percent IS NULL),
  CONSTRAINT check_nitrogen_range CHECK (nitrogen_percent BETWEEN 0 AND 100 OR nitrogen_percent IS NULL),
  CONSTRAINT check_particle_size_positive CHECK (particle_size_mm > 0 OR particle_size_mm IS NULL),
  CONSTRAINT check_cellulose_range CHECK (cellulose_percent BETWEEN 0 AND 100 OR cellulose_percent IS NULL),
  CONSTRAINT check_hemicellulose_range CHECK (hemicellulose_percent BETWEEN 0 AND 100 OR hemicellulose_percent IS NULL),
  CONSTRAINT check_lignin_range CHECK (lignin_percent BETWEEN 0 AND 100 OR lignin_percent IS NULL),
  CONSTRAINT check_extractives_range CHECK (extractives_percent BETWEEN 0 AND 100 OR extractives_percent IS NULL)
);

-- Indexes
CREATE INDEX idx_feedstock_type ON public.feedstock(feedstock_type);
CREATE INDEX idx_feedstock_species ON public.feedstock(species);
CREATE INDEX idx_feedstock_search ON public.feedstock USING GIN(search_vector);
CREATE INDEX idx_feedstock_deleted_at ON public.feedstock(deleted_at) WHERE deleted_at IS NULL;

-- ============================================================================
-- 3️⃣ PROCESS TABLE
-- ============================================================================
CREATE TABLE public.process (
  process_id SERIAL PRIMARY KEY,
  process_type TEXT NOT NULL,
  temperature_c NUMERIC,
  heating_rate_c_min NUMERIC,
  residence_time_min NUMERIC,
  flow_rate_ml_min NUMERIC,
  atmosphere TEXT,
  pressure_mpa NUMERIC,
  notes TEXT,
  
  -- Audit fields
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  
  -- Constraints
  -- Note: No unique constraint - same process parameters can vary or be partially reported across studies
  CONSTRAINT check_temperature_positive CHECK (temperature_c > 0 OR temperature_c IS NULL),
  CONSTRAINT check_heating_rate_positive CHECK (heating_rate_c_min > 0 OR heating_rate_c_min IS NULL),
  CONSTRAINT check_residence_time_positive CHECK (residence_time_min > 0 OR residence_time_min IS NULL),
  CONSTRAINT check_flow_rate_positive CHECK (flow_rate_ml_min > 0 OR flow_rate_ml_min IS NULL),
  CONSTRAINT check_pressure_non_negative CHECK (pressure_mpa >= 0 OR pressure_mpa IS NULL)
);

-- Indexes
CREATE INDEX idx_process_type_temp ON public.process(process_type, temperature_c);
CREATE INDEX idx_process_deleted_at ON public.process(deleted_at) WHERE deleted_at IS NULL;

-- ============================================================================
-- 4️⃣ BIOCHAR TABLE (Core table)
-- ============================================================================
CREATE TABLE public.biochar (
  biochar_id SERIAL PRIMARY KEY,
  source_id INT NOT NULL,
  feedstock_id INT NOT NULL,
  process_id INT NOT NULL,
  biochar_label TEXT,
  
  -- Product yields
  solid_yield_percent NUMERIC,
  liquid_yield_percent NUMERIC,
  gas_yield_percent NUMERIC,
  
  production_scale TEXT CHECK (
    production_scale IN ('laboratory', 'pilot', 'commercial', 'unknown')
  ),
  notes TEXT,
  
  -- Audit fields
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  
  -- Constraints
  CONSTRAINT fk_biochar_source
    FOREIGN KEY (source_id) REFERENCES public.data_source(source_id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_biochar_feedstock
    FOREIGN KEY (feedstock_id) REFERENCES public.feedstock(feedstock_id)
    ON DELETE RESTRICT,
  CONSTRAINT fk_biochar_process
    FOREIGN KEY (process_id) REFERENCES public.process(process_id)
    ON DELETE RESTRICT,
  CONSTRAINT unique_biochar_definition
    UNIQUE (source_id, feedstock_id, process_id),
  CONSTRAINT check_solid_yield_range CHECK (solid_yield_percent BETWEEN 0 AND 100),
  CONSTRAINT check_liquid_yield_range CHECK (liquid_yield_percent BETWEEN 0 AND 100),
  CONSTRAINT check_gas_yield_range CHECK (gas_yield_percent BETWEEN 0 AND 100)
);

-- Indexes
CREATE INDEX idx_biochar_source_id ON public.biochar(source_id);
CREATE INDEX idx_biochar_feedstock_id ON public.biochar(feedstock_id);
CREATE INDEX idx_biochar_process_id ON public.biochar(process_id);
CREATE INDEX idx_biochar_composite ON public.biochar(feedstock_id, process_id);
CREATE INDEX idx_biochar_deleted_at ON public.biochar(deleted_at) WHERE deleted_at IS NULL;

-- ============================================================================
-- 5️⃣ BIOCHAR PROPERTIES TABLE
-- ============================================================================
CREATE TABLE public.biochar_properties (
  property_id SERIAL PRIMARY KEY,
  biochar_id INT NOT NULL,
  
  -- Physical properties
  surface_area_m2_g NUMERIC,
  pore_volume_cm3_g NUMERIC,
  particle_size_mm NUMERIC,
  bulk_density_g_cm3 NUMERIC,
  
  -- Chemical composition (ultimate analysis)
  carbon_percent NUMERIC,
  hydrogen_percent NUMERIC,
  nitrogen_percent NUMERIC,
  oxygen_percent NUMERIC,
  ash_percent NUMERIC,
  sulfur_percent NUMERIC,
  
  -- Proximate analysis
  volatile_matter_percent NUMERIC,
  fixed_carbon_percent NUMERIC,
  moisture_percent NUMERIC,
  
  -- pH and electrical properties
  ph NUMERIC,
  electrical_conductivity_ds_m NUMERIC,
  
  -- Major elements
  phosphorus_percent NUMERIC,
  potassium_percent NUMERIC,
  calcium_percent NUMERIC,
  magnesium_percent NUMERIC,
  
  -- Environmental properties
  cation_exchange_capacity_cmol_kg NUMERIC,
  water_holding_capacity_percent NUMERIC,
  
  -- Analysis metadata
  analysis_method TEXT,
  measurement_conditions TEXT,
  notes TEXT,
  
  -- Audit fields
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  
  -- Constraints
  CONSTRAINT fk_properties_biochar
    FOREIGN KEY (biochar_id) REFERENCES public.biochar(biochar_id)
    ON DELETE CASCADE,
  CONSTRAINT unique_biochar_properties
    UNIQUE (biochar_id),
  CONSTRAINT check_ph_range CHECK (ph BETWEEN 0 AND 14)
);

-- Indexes
CREATE INDEX idx_properties_biochar_id ON public.biochar_properties(biochar_id);

-- ============================================================================
-- TRIGGERS FOR AUTOMATIC TIMESTAMP UPDATES
-- ============================================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_data_source_updated_at
  BEFORE UPDATE ON public.data_source
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_feedstock_updated_at
  BEFORE UPDATE ON public.feedstock
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_process_updated_at
  BEFORE UPDATE ON public.process
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_biochar_updated_at
  BEFORE UPDATE ON public.biochar
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_biochar_properties_updated_at
  BEFORE UPDATE ON public.biochar_properties
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================================
-- ROW-LEVEL SECURITY (RLS) SETUP
-- ============================================================================
ALTER TABLE public.data_source ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedstock ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.process ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biochar ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biochar_properties ENABLE ROW LEVEL SECURITY;

-- Example policies (adjust based on your authentication needs)
-- Read access for all authenticated users
CREATE POLICY "Enable read access for authenticated users" ON public.data_source
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Enable read access for authenticated users" ON public.feedstock
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Enable read access for authenticated users" ON public.process
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Enable read access for authenticated users" ON public.biochar
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Enable read access for authenticated users" ON public.biochar_properties
  FOR SELECT USING (auth.role() = 'authenticated');

-- Insert/Update/Delete for authenticated users
CREATE POLICY "Enable insert for authenticated users" ON public.data_source
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON public.feedstock
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON public.process
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON public.biochar
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable insert for authenticated users" ON public.biochar_properties
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- ============================================================================
-- USEFUL VIEWS
-- ============================================================================

-- Complete biochar information view
CREATE OR REPLACE VIEW public.v_biochar_complete AS
SELECT 
  b.biochar_id,
  b.biochar_label,
  b.solid_yield_percent,
  b.liquid_yield_percent,
  b.gas_yield_percent,
  b.production_scale,
  
  -- Source info
  ds.source_title,
  ds.authors,
  ds.year,
  ds.journal,
  ds.doi,
  
  -- Feedstock info
  f.feedstock_name,
  f.species,
  f.feedstock_type,
  f.pretreatment,
  f.moisture_percent as feedstock_moisture,
  f.ash_percent as feedstock_ash,
  f.volatile_matter_percent as feedstock_vm,
  f.fixed_carbon_percent as feedstock_fc,
  f.carbon_percent as feedstock_carbon,
  f.hydrogen_percent as feedstock_hydrogen,
  f.oxygen_percent as feedstock_oxygen,
  f.nitrogen_percent as feedstock_nitrogen,
  f.particle_size_mm as feedstock_particle_size,
  f.cellulose_percent as feedstock_cellulose,
  f.hemicellulose_percent as feedstock_hemicellulose,
  f.lignin_percent as feedstock_lignin,
  f.extractives_percent as feedstock_extractives,
  
  -- Process info
  p.process_type,
  p.temperature_c,
  p.heating_rate_c_min,
  p.residence_time_min,
  p.atmosphere,
  p.pressure_mpa,
  
  -- Biochar properties
  bp.surface_area_m2_g,
  bp.carbon_percent as biochar_carbon,
  bp.hydrogen_percent as biochar_hydrogen,
  bp.oxygen_percent as biochar_oxygen,
  bp.nitrogen_percent as biochar_nitrogen,
  bp.ash_percent as biochar_ash,
  bp.ph,
  bp.cation_exchange_capacity_cmol_kg,
  
  b.created_at,
  b.updated_at
FROM public.biochar b
JOIN public.data_source ds ON b.source_id = ds.source_id
JOIN public.feedstock f ON b.feedstock_id = f.feedstock_id
JOIN public.process p ON b.process_id = p.process_id
LEFT JOIN public.biochar_properties bp ON b.biochar_id = bp.biochar_id
WHERE b.deleted_at IS NULL
  AND ds.deleted_at IS NULL
  AND f.deleted_at IS NULL
  AND p.deleted_at IS NULL;