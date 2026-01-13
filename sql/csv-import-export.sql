-- ============================================================================
-- CSV IMPORT TEMPLATES FOR BIOCHAR DATABASE
-- ============================================================================

-- ============================================================================
-- 1. DATA SOURCE CSV FORMAT
-- ============================================================================

/*
CSV Template: data_source.csv

source_title,authors,year,journal,doi,notes
"Biochar production from rice husk pyrolysis","Kumar A., Singh R., Zhang L.",2023,"Construction and Building Materials","10.1016/j.conbuildmat.2023.12345","Comprehensive study"
"Effects of pyrolysis temperature","Smith J., Brown M.",2022,"Biomass and Bioenergy","10.1016/j.biombioe.2022.98765",
"Optimization of slow pyrolysis","Chen W., Li H.",2024,"Carbon Journal",,
*/

-- Import from CSV
\COPY public.data_source(source_title, authors, year, journal, doi, notes) 
FROM '/path/to/data_source.csv' 
WITH (FORMAT csv, HEADER true, NULL '');

-- ============================================================================
-- 2. FEEDSTOCK CSV FORMAT
-- ============================================================================

/*
CSV Template: feedstock.csv

feedstock_name,species,feedstock_type,pretreatment,moisture_percent,ash_percent,volatile_matter_percent,fixed_carbon_percent,carbon_percent,hydrogen_percent,oxygen_percent,nitrogen_percent,particle_size_mm,cellulose_percent,hemicellulose_percent,lignin_percent,extractives_percent,notes
Rice Husk,Oryza sativa,Agricultural Residue,None,8.5,18.2,65.8,15.5,38.5,5.2,37.8,0.8,2.0,32.5,21.3,18.7,5.2,"Dried at 105°C"
Pine Wood,Pinus radiata,Forestry Residue,,12.0,,,,,48.5,6.1,44.2,0.3,,,,,
Wheat Straw,,Agricultural Residue,,,,,,42.3,,,,,6.8,,,,
Coconut Shell,,Agricultural Residue,None,,1.2,,,52.3,,,,,,38.5,,
*/

-- Import from CSV
\COPY public.feedstock(feedstock_name, species, feedstock_type, pretreatment, moisture_percent, ash_percent, volatile_matter_percent, fixed_carbon_percent, carbon_percent, hydrogen_percent, oxygen_percent, nitrogen_percent, particle_size_mm, cellulose_percent, hemicellulose_percent, lignin_percent, extractives_percent, notes) 
FROM '/path/to/feedstock.csv' 
WITH (FORMAT csv, HEADER true, NULL '');

-- ============================================================================
-- 3. PROCESS CSV FORMAT
-- ============================================================================

/*
CSV Template: process.csv

process_type,temperature_c,heating_rate_c_min,residence_time_min,flow_rate_ml_min,atmosphere,pressure_mpa,notes
Slow Pyrolysis,500,10,60,200,Nitrogen,0.1,"Tube furnace"
Fast Pyrolysis,600,100,5,,Nitrogen,,
Gasification,800,,,,,Air,,"Downdraft gasifier"
Hydrothermal Carbonization,220,,180,,Water vapor,2.5,
Torrefaction,300,,30,,Nitrogen,,
*/

-- Import from CSV
\COPY public.process(process_type, temperature_c, heating_rate_c_min, residence_time_min, flow_rate_ml_min, atmosphere, pressure_mpa, notes) 
FROM '/path/to/process.csv' 
WITH (FORMAT csv, HEADER true, NULL '');

-- ============================================================================
-- 4. BIOCHAR CSV FORMAT
-- ============================================================================

/*
CSV Template: biochar.csv
Note: source_id, feedstock_id, process_id must exist in respective tables

biochar_id,source_id,feedstock_id,process_id,biochar_label,solid_yield_percent,liquid_yield_percent,gas_yield_percent,production_scale,notes
,1,1,1,RH-500-SP,35.5,42.3,22.2,laboratory,"Rice husk biochar at 500°C"
,2,3,2,WS-600-FP,28.7,,,pilot,
,1,2,1,PW-500,,,,laboratory,
*/

-- Import from CSV
\COPY public.biochar(source_id, feedstock_id, process_id, biochar_label, solid_yield_percent, liquid_yield_percent, gas_yield_percent, production_scale, notes) 
FROM '/path/to/biochar.csv' 
WITH (FORMAT csv, HEADER true, NULL '');

-- ============================================================================
-- 5. BIOCHAR PROPERTIES CSV FORMAT
-- ============================================================================

/*
CSV Template: biochar_properties.csv
Note: biochar_id must exist in biochar table

property_id,biochar_id,surface_area_m2_g,pore_volume_cm3_g,particle_size_mm,bulk_density_g_cm3,carbon_percent,hydrogen_percent,nitrogen_percent,oxygen_percent,ash_percent,sulfur_percent,volatile_matter_percent,fixed_carbon_percent,moisture_percent,ph,electrical_conductivity_ds_m,phosphorus_percent,potassium_percent,calcium_percent,magnesium_percent,cation_exchange_capacity_cmol_kg,water_holding_capacity_percent,analysis_method,measurement_conditions,notes
,1,425.5,0.32,1.5,0.45,68.5,2.8,1.2,8.3,19.2,0.2,12.5,68.3,2.1,9.2,2.8,0.8,1.2,2.5,0.6,45.6,185.0,"BET for SA, CHNS analyzer",,"After 6 months storage"
,2,385.2,,,,,72.3,,,,,,,,,8.9,,,,,,,,,
,3,,,,,65.8,3.2,1.8,12.5,16.7,,,,,10.2,,,,,,52.3,185.0,,,
*/

-- Import from CSV
\COPY public.biochar_properties(biochar_id, surface_area_m2_g, pore_volume_cm3_g, particle_size_mm, bulk_density_g_cm3, carbon_percent, hydrogen_percent, nitrogen_percent, oxygen_percent, ash_percent, sulfur_percent, volatile_matter_percent, fixed_carbon_percent, moisture_percent, ph, electrical_conductivity_ds_m, phosphorus_percent, potassium_percent, calcium_percent, magnesium_percent, cation_exchange_capacity_cmol_kg, water_holding_capacity_percent, analysis_method, measurement_conditions, notes) 
FROM '/path/to/biochar_properties.csv' 
WITH (FORMAT csv, HEADER true, NULL '');

-- ============================================================================
-- 6. EXPORT TO CSV
-- ============================================================================

-- Export complete biochar data to CSV
\COPY (SELECT * FROM public.v_biochar_complete) 
TO '/path/to/export_biochar_complete.csv' 
WITH (FORMAT csv, HEADER true);

-- Export data_source to CSV
\COPY public.data_source 
TO '/path/to/export_data_source.csv' 
WITH (FORMAT csv, HEADER true);

-- Export feedstock to CSV
\COPY public.feedstock 
TO '/path/to/export_feedstock.csv' 
WITH (FORMAT csv, HEADER true);

-- Export custom query to CSV
\COPY (
  SELECT 
    b.biochar_label,
    f.feedstock_name,
    p.process_type,
    p.temperature_c,
    bp.carbon_percent,
    bp.surface_area_m2_g
  FROM public.biochar b
  JOIN public.feedstock f ON b.feedstock_id = f.feedstock_id
  JOIN public.process p ON b.process_id = p.process_id
  LEFT JOIN public.biochar_properties bp ON b.biochar_id = bp.biochar_id
  WHERE b.deleted_at IS NULL
) 
TO '/path/to/export_custom.csv' 
WITH (FORMAT csv, HEADER true);

-- ============================================================================
-- 7. SIMPLIFIED CSV TEMPLATES (MINIMAL DATA)
-- ============================================================================

/*
MINIMAL CSV - data_source_simple.csv
source_title,authors,year
"Biochar from rice husk","Kumar A.",2023
"Wood pyrolysis study","Smith J.",2022
"Agricultural waste biochar","Chen W.",2024
*/

/*
MINIMAL CSV - feedstock_simple.csv
feedstock_name,feedstock_type,carbon_percent
Rice Husk,Agricultural Residue,38.5
Pine Wood,Forestry Residue,48.5
Wheat Straw,Agricultural Residue,42.3
*/

/*
MINIMAL CSV - process_simple.csv
process_type,temperature_c,atmosphere
Slow Pyrolysis,500,Nitrogen
Slow Pyrolysis,600,Nitrogen
Fast Pyrolysis,600,Nitrogen
Gasification,800,Air
*/

-- ============================================================================
-- 8. SUPABASE CSV IMPORT (Via Dashboard)
-- ============================================================================

/*
For Supabase Dashboard Import:

1. Go to Table Editor
2. Select table (e.g., feedstock)
3. Click "Insert" → "Import data from CSV"
4. Upload CSV file
5. Map columns
6. Import

CSV Requirements:
- UTF-8 encoding
- Comma-separated
- Header row required
- Empty cells for NULL values
- No quotes needed unless text contains commas
*/

-- ============================================================================
-- 9. HANDLING SPECIAL CHARACTERS IN CSV
-- ============================================================================

/*
CSV with special characters: data_source_special.csv

source_title,authors,year,notes
"Biochar: Production, Properties, and Applications","Kumar, A.; Singh, R.",2023,"Study includes CO₂ adsorption"
"Effect of 500°C pyrolysis","Chen, W.",2024,"Temperature range: 400-600°C"
"Multi-line study
with description","Lee, K.",2023,"
Complex notes
spanning multiple lines
"
*/

-- Import with special encoding
\COPY public.data_source(source_title, authors, year, notes) 
FROM '/path/to/data_source_special.csv' 
WITH (FORMAT csv, HEADER true, ENCODING 'UTF8', NULL '');

-- ============================================================================
-- 10. BULK IMPORT SCRIPT EXAMPLE
-- ============================================================================

-- Import all tables in sequence
BEGIN;

-- Import sources
\COPY public.data_source(source_title, authors, year, journal, doi, notes) 
FROM '/data/data_source.csv' WITH (FORMAT csv, HEADER true, NULL '');

-- Import feedstocks
\COPY public.feedstock(feedstock_name, species, feedstock_type, pretreatment, moisture_percent, ash_percent, carbon_percent, hydrogen_percent, oxygen_percent, nitrogen_percent, cellulose_percent, hemicellulose_percent, lignin_percent, notes) 
FROM '/data/feedstock.csv' WITH (FORMAT csv, HEADER true, NULL '');

-- Import processes
\COPY public.process(process_type, temperature_c, heating_rate_c_min, residence_time_min, flow_rate_ml_min, atmosphere, pressure_mpa, notes) 
FROM '/data/process.csv' WITH (FORMAT csv, HEADER true, NULL '');

-- Import biochar (must have valid foreign keys)
\COPY public.biochar(source_id, feedstock_id, process_id, biochar_label, solid_yield_percent, liquid_yield_percent, gas_yield_percent, production_scale, notes) 
FROM '/data/biochar.csv' WITH (FORMAT csv, HEADER true, NULL '');

-- Import properties
\COPY public.biochar_properties(biochar_id, surface_area_m2_g, carbon_percent, hydrogen_percent, nitrogen_percent, oxygen_percent, ash_percent, ph, cation_exchange_capacity_cmol_kg, notes) 
FROM '/data/biochar_properties.csv' WITH (FORMAT csv, HEADER true, NULL '');

COMMIT;

-- ============================================================================
-- 11. ERROR HANDLING FOR CSV IMPORTS
-- ============================================================================

-- Test import with error logging
DO $$
BEGIN
  -- Try to import
  COPY public.feedstock(feedstock_name, carbon_percent) 
  FROM '/data/feedstock.csv' WITH (FORMAT csv, HEADER true);
  
  RAISE NOTICE 'Import successful';
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'Import failed: %', SQLERRM;
END $$;

-- ============================================================================
-- 12. TEMPLATE FILES TO DOWNLOAD
-- ============================================================================

/*
Create empty CSV templates with headers only:
*/

-- Generate empty data_source template
\COPY (SELECT source_title, authors, year, journal, doi, notes FROM public.data_source LIMIT 0) 
TO '/templates/data_source_template.csv' 
WITH (FORMAT csv, HEADER true);

-- Generate empty feedstock template
\COPY (SELECT feedstock_name, species, feedstock_type, pretreatment, moisture_percent, ash_percent, volatile_matter_percent, fixed_carbon_percent, carbon_percent, hydrogen_percent, oxygen_percent, nitrogen_percent, particle_size_mm, cellulose_percent, hemicellulose_percent, lignin_percent, extractives_percent, notes FROM public.feedstock LIMIT 0) 
TO '/templates/feedstock_template.csv' 
WITH (FORMAT csv, HEADER true);

-- Generate empty process template
\COPY (SELECT process_type, temperature_c, heating_rate_c_min, residence_time_min, flow_rate_ml_min, atmosphere, pressure_mpa, notes FROM public.process LIMIT 0) 
TO '/templates/process_template.csv' 
WITH (FORMAT csv, HEADER true);
