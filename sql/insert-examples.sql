-- ============================================================================
-- INSERT EXAMPLES FOR BIOCHAR DATABASE
-- ============================================================================

-- ============================================================================
-- 1. INSERT DATA SOURCE (Research Paper)
-- ============================================================================

-- Example 1: Full information
INSERT INTO public.data_source (source_title, authors, year, journal, doi, notes)
VALUES (
  'Biochar production from rice husk pyrolysis and its application in cement',
  'Kumar A., Singh R., Zhang L., Wang X.',
  2023,
  'Construction and Building Materials',
  '10.1016/j.conbuildmat.2023.12345',
  'Comprehensive study on rice husk biochar properties and concrete performance'
);

-- Example 2: Missing some information
INSERT INTO public.data_source (source_title, authors, year)
VALUES (
  'Effects of pyrolysis temperature on biochar characteristics',
  'Smith J., Brown M.',
  2022
);

-- Example 3: Conference paper
INSERT INTO public.data_source (source_title, authors, year, journal, notes)
VALUES (
  'Optimization of slow pyrolysis for agricultural waste',
  'Chen W., Li H., Kumar P.',
  2024,
  'International Conference on Sustainable Materials',
  'Conference proceedings - peer reviewed'
);

-- ============================================================================
-- 2. INSERT FEEDSTOCK (Biomass)
-- ============================================================================

-- Example 1: Rice husk with full composition
INSERT INTO public.feedstock (
  feedstock_name,
  species,
  feedstock_type,
  pretreatment,
  moisture_percent,
  ash_percent,
  volatile_matter_percent,
  fixed_carbon_percent,
  carbon_percent,
  hydrogen_percent,
  oxygen_percent,
  nitrogen_percent,
  cellulose_percent,
  hemicellulose_percent,
  lignin_percent,
  extractives_percent,
  notes
)
VALUES (
  'Rice Husk',
  'Oryza sativa',
  'Agricultural Residue',
  'None',
  8.5,
  18.2,
  65.8,
  15.5,
  38.5,
  5.2,
  37.8,
  0.8,
  32.5,
  21.3,
  18.7,
  5.2,
  'Collected from local rice mill, dried at 105°C before analysis'
);

-- Example 2: Wood with partial data (missing lignocellulosic components)
INSERT INTO public.feedstock (
  feedstock_name,
  species,
  feedstock_type,
  moisture_percent,
  carbon_percent,
  hydrogen_percent,
  oxygen_percent,
  nitrogen_percent
)
VALUES (
  'Pine Wood',
  'Pinus radiata',
  'Forestry Residue',
  12.0,
  48.5,
  6.1,
  44.2,
  0.3
);

-- Example 3: Agricultural waste with minimal data
INSERT INTO public.feedstock (
  feedstock_name,
  feedstock_type,
  carbon_percent,
  ash_percent
)
VALUES (
  'Wheat Straw',
  'Agricultural Residue',
  42.3,
  6.8
);

-- Example 4: Municipal solid waste
INSERT INTO public.feedstock (
  feedstock_name,
  feedstock_type,
  pretreatment,
  moisture_percent,
  ash_percent,
  carbon_percent,
  notes
)
VALUES (
  'Food Waste',
  'Municipal Waste',
  'Dried at 80°C for 24h',
  15.2,
  8.5,
  45.6,
  'Mixed food waste from university cafeteria'
);

-- ============================================================================
-- 3. INSERT PROCESS
-- ============================================================================

-- Example 1: Slow pyrolysis with full parameters
INSERT INTO public.process (
  process_type,
  temperature_c,
  heating_rate_c_min,
  residence_time_min,
  flow_rate_ml_min,
  atmosphere,
  pressure_mpa,
  notes
)
VALUES (
  'Slow Pyrolysis',
  500,
  10,
  60,
  200,
  'Nitrogen',
  0.1,
  'Tube furnace, continuous nitrogen flow'
);

-- Example 2: Fast pyrolysis (missing flow rate)
INSERT INTO public.process (
  process_type,
  temperature_c,
  heating_rate_c_min,
  residence_time_min,
  atmosphere
)
VALUES (
  'Fast Pyrolysis',
  600,
  100,
  5,
  'Nitrogen'
);

-- Example 3: Gasification
INSERT INTO public.process (
  process_type,
  temperature_c,
  atmosphere,
  notes
)
VALUES (
  'Gasification',
  800,
  'Air',
  'Downdraft gasifier, equivalence ratio 0.3'
);

-- Example 4: Hydrothermal carbonization
INSERT INTO public.process (
  process_type,
  temperature_c,
  residence_time_min,
  pressure_mpa,
  atmosphere
)
VALUES (
  'Hydrothermal Carbonization',
  220,
  180,
  2.5,
  'Water vapor'
);

-- Example 5: Torrefaction
INSERT INTO public.process (
  process_type,
  temperature_c,
  residence_time_min,
  atmosphere
)
VALUES (
  'Torrefaction',
  300,
  30,
  'Nitrogen'
);

-- ============================================================================
-- 4. INSERT BIOCHAR (Core Entry)
-- ============================================================================
-- Note: Use the IDs returned from previous inserts

-- Example 1: Full biochar entry
INSERT INTO public.biochar (
  source_id,
  feedstock_id,
  process_id,
  biochar_label,
  solid_yield_percent,
  liquid_yield_percent,
  gas_yield_percent,
  production_scale,
  notes
)
VALUES (
  1,  -- Replace with actual source_id
  1,  -- Replace with actual feedstock_id
  1,  -- Replace with actual process_id
  'RH-500-SP',
  35.5,
  42.3,
  22.2,
  'laboratory',
  'Rice husk biochar at 500°C slow pyrolysis'
);

-- Example 2: Biochar with missing yield data
INSERT INTO public.biochar (
  source_id,
  feedstock_id,
  process_id,
  biochar_label,
  solid_yield_percent,
  production_scale
)
VALUES (
  2,
  3,
  2,
  'WS-600-FP',
  28.7,
  'pilot'
);

-- Example 3: Simple entry
INSERT INTO public.biochar (
  source_id,
  feedstock_id,
  process_id,
  biochar_label
)
VALUES (
  1,
  2,
  1,
  'PW-500'
);

-- ============================================================================
-- 5. INSERT BIOCHAR PROPERTIES
-- ============================================================================
-- Note: biochar_id must exist from previous insert

-- Example 1: Comprehensive properties
INSERT INTO public.biochar_properties (
  biochar_id,
  surface_area_m2_g,
  pore_volume_cm3_g,
  bulk_density_g_cm3,
  carbon_percent,
  hydrogen_percent,
  nitrogen_percent,
  oxygen_percent,
  ash_percent,
  volatile_matter_percent,
  fixed_carbon_percent,
  ph,
  electrical_conductivity_ds_m,
  cation_exchange_capacity_cmol_kg,
  analysis_method,
  notes
)
VALUES (
  1,  -- Replace with actual biochar_id
  425.5,
  0.32,
  0.45,
  68.5,
  2.8,
  1.2,
  8.3,
  19.2,
  12.5,
  68.3,
  9.2,
  2.8,
  45.6,
  'BET for surface area, CHNS analyzer for elemental analysis',
  'Measured after 6 months storage in sealed container'
);

-- Example 2: Basic properties only
INSERT INTO public.biochar_properties (
  biochar_id,
  surface_area_m2_g,
  carbon_percent,
  ph
)
VALUES (
  2,
  385.2,
  72.3,
  8.9
);

-- Example 3: Properties with environmental data
INSERT INTO public.biochar_properties (
  biochar_id,
  carbon_percent,
  hydrogen_percent,
  oxygen_percent,
  nitrogen_percent,
  ash_percent,
  ph,
  cation_exchange_capacity_cmol_kg,
  water_holding_capacity_percent
)
VALUES (
  3,
  65.8,
  3.2,
  12.5,
  1.8,
  16.7,
  10.2,
  52.3,
  185.0
);

-- ============================================================================
-- 6. BULK INSERT WITH RETURNING (Get IDs back)
-- ============================================================================

-- Insert and get ID back
WITH new_source AS (
  INSERT INTO public.data_source (source_title, authors, year)
  VALUES ('Biochar in construction', 'Lee K., Park S.', 2024)
  RETURNING source_id
),
new_feedstock AS (
  INSERT INTO public.feedstock (feedstock_name, feedstock_type, carbon_percent)
  VALUES ('Bamboo', 'Forestry Residue', 46.8)
  RETURNING feedstock_id
),
new_process AS (
  INSERT INTO public.process (process_type, temperature_c, atmosphere)
  VALUES ('Slow Pyrolysis', 550, 'Nitrogen')
  RETURNING process_id
)
INSERT INTO public.biochar (source_id, feedstock_id, process_id, biochar_label)
SELECT 
  new_source.source_id,
  new_feedstock.feedstock_id,
  new_process.process_id,
  'Bamboo-550'
FROM new_source, new_feedstock, new_process
RETURNING biochar_id;

-- ============================================================================
-- 7. INSERT MULTIPLE ROWS AT ONCE
-- ============================================================================

-- Insert multiple feedstocks
INSERT INTO public.feedstock (feedstock_name, feedstock_type, carbon_percent, ash_percent)
VALUES 
  ('Corn Stover', 'Agricultural Residue', 44.2, 5.8),
  ('Sugarcane Bagasse', 'Agricultural Residue', 45.6, 3.2),
  ('Cotton Stalks', 'Agricultural Residue', 43.8, 7.5);

-- Insert multiple processes
INSERT INTO public.process (process_type, temperature_c, atmosphere)
VALUES 
  ('Slow Pyrolysis', 400, 'Nitrogen'),
  ('Slow Pyrolysis', 500, 'Nitrogen'),
  ('Slow Pyrolysis', 600, 'Nitrogen'),
  ('Slow Pyrolysis', 700, 'Nitrogen');

-- ============================================================================
-- 8. INSERT WITH CONFLICT HANDLING (UPSERT)
-- ============================================================================

-- Insert or update if exists (useful for data imports)
INSERT INTO public.feedstock (
  feedstock_name, 
  species, 
  feedstock_type, 
  carbon_percent,
  ash_percent
)
VALUES (
  'Rice Husk',
  'Oryza sativa',
  'Agricultural Residue',
  39.5,
  17.8
)
ON CONFLICT DO NOTHING;  -- Skip if duplicate (based on any unique constraint)

-- Or update on conflict
-- Note: This only works if you add a unique constraint back
/*
INSERT INTO public.feedstock (feedstock_name, species, carbon_percent)
VALUES ('Rice Husk', 'Oryza sativa', 40.0)
ON CONFLICT (feedstock_name, species) 
DO UPDATE SET 
  carbon_percent = EXCLUDED.carbon_percent,
  updated_at = NOW();
*/

-- ============================================================================
-- 9. PRACTICAL WORKFLOW EXAMPLE
-- ============================================================================

-- Step 1: Insert source and get ID
INSERT INTO public.data_source (source_title, authors, year, doi)
VALUES (
  'Biochar from coconut shell: Production and characterization',
  'Nguyen T., Pham L., Tran H.',
  2023,
  '10.1016/j.biomass.2023.45678'
)
RETURNING source_id;  -- Returns: 10 (example)

-- Step 2: Insert feedstock
INSERT INTO public.feedstock (
  feedstock_name,
  feedstock_type,
  carbon_percent,
  ash_percent,
  lignin_percent
)
VALUES (
  'Coconut Shell',
  'Agricultural Residue',
  52.3,
  1.2,
  38.5
)
RETURNING feedstock_id;  -- Returns: 25 (example)

-- Step 3: Insert process
INSERT INTO public.process (
  process_type,
  temperature_c,
  residence_time_min,
  atmosphere
)
VALUES (
  'Slow Pyrolysis',
  600,
  90,
  'Nitrogen'
)
RETURNING process_id;  -- Returns: 18 (example)

-- Step 4: Insert biochar
INSERT INTO public.biochar (
  source_id,
  feedstock_id,
  process_id,
  biochar_label,
  solid_yield_percent,
  production_scale
)
VALUES (
  10,  -- From step 1
  25,  -- From step 2
  18,  -- From step 3
  'CS-600-BC',
  32.5,
  'laboratory'
)
RETURNING biochar_id;  -- Returns: 45 (example)

-- Step 5: Insert properties
INSERT INTO public.biochar_properties (
  biochar_id,
  surface_area_m2_g,
  carbon_percent,
  ph,
  fixed_carbon_percent
)
VALUES (
  45,  -- From step 4
  685.3,
  78.9,
  10.5,
  82.1
);

-- ============================================================================
-- 10. VALIDATION QUERIES (Check before insert)
-- ============================================================================

-- Check if source already exists
SELECT source_id, source_title, year 
FROM public.data_source
WHERE doi = '10.1016/j.conbuildmat.2023.12345'
  AND deleted_at IS NULL;

-- Check if similar feedstock exists
SELECT feedstock_id, feedstock_name, species, carbon_percent
FROM public.feedstock
WHERE feedstock_name ILIKE '%rice husk%'
  AND deleted_at IS NULL;

-- Check if process exists
SELECT process_id, process_type, temperature_c
FROM public.process
WHERE process_type = 'Slow Pyrolysis'
  AND temperature_c = 500
  AND deleted_at IS NULL;

-- Check if biochar combination exists
SELECT b.biochar_id, b.biochar_label, ds.source_title
FROM public.biochar b
JOIN public.data_source ds ON b.source_id = ds.source_id
WHERE b.source_id = 1
  AND b.feedstock_id = 1
  AND b.process_id = 1
  AND b.deleted_at IS NULL;
