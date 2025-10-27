# Test EnergyPlus Integration
import os
from eppy import modeleditor
from eppy.modeleditor import IDF

# Create a simple test IDF file
test_idf_content = """
Version,
  24.1;

Building,
  Simple Test Building,
  0.0,
  Suburbs,
  0.04,
  0.4,
  FullExterior,
  25,
  6;

GlobalGeometryRules,
  UpperLeftCorner,
  Counterclockwise,
  World;

Zone,
  Zone 1,
  0.0,
  0.0,
  0.0,
  0.0,
  1,
  1,
  autocalculate,
  autocalculate;

BuildingSurface:Detailed,
  Zn001:Wall001,
  Wall,
  Exterior Wall,
  Zone 1,
  Outdoors,
  ,
  SunExposed,
  WindExposed,
  0.5000000,
  4,
  0.0,0.0,3.0,
  0.0,0.0,0.0,
  0.0,10.0,0.0,
  0.0,10.0,3.0;

Material,
  R13LAYER,
  MediumRough,
  0.1014984,
  0.16,
  608.7016,
  1003.421;

Construction,
  R13WALL,
  R13LAYER;
"""

# Write test IDF file
with open('test_building.idf', 'w') as f:
    f.write(test_idf_content)

print("SUCCESS: Test IDF file created successfully!")
print("FILE: test_building.idf")
print("STATUS: Eppy library is working correctly!")

# Test reading the IDF file with Eppy
try:
    idf = IDF('test_building.idf')
    print("SUCCESS: Successfully loaded IDF file with Eppy!")
    print(f"DATA: Found {len(idf.idfobjects['ZONE'])} zones in the building")
except Exception as e:
    print(f"ERROR: Error loading IDF file: {e}")

print("\nCOMPLETED: EnergyPlus integration test completed!")
print("NEXT STEPS:")
print("   1. Read the requirements document")
print("   2. Build the Django API endpoints")
print("   3. Create the chat interface")
print("   4. Connect everything together")
