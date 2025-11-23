# CLAUDE.md - Project Derdio

## Project Overview

Project Derdio is a scientific experiment for the **Astro Pi Mission Space Lab** challenge, which gives students the opportunity to run experiments on the International Space Station (ISS). More info: https://astro-pi.org/missions/space-lab/

### Mission Objective

Compare atmospheric air parameters (pressure, temperature, humidity, air density) between:
- Earth surface conditions (various lighting scenarios)
- ISS interior (under cosmic radiation and microgravity)

### Experiment Parameters

- **Test period**: 150 minutes per experiment
- **Recording interval**: Every 10 minutes (some scripts use 2-minute intervals)
- **Conditions tested**: Day light, artificial illumination, full darkness

## Codebase Structure

```
projectderdio/
├── Derdio.py              # Main ISS experiment script (production)
├── Derdio experiment 1.py # Basic sensor test script
├── Experiment Data 1.py   # Infinite loop data collection with ISS tracking
├── env_sensors.py         # Environment sensors with CPU temperature logging
├── README.md              # Project description
├── .gitignore             # Python gitignore
└── CLAUDE.md              # This file
```

## File Descriptions

### Derdio.py (Main Script)
- **Purpose**: Production script designed for ISS deployment
- **Features**: Finite loop (16 iterations), ISS position tracking via TLE data
- **Output**: `DerdioLog.csv` with columns: `iss.Lat, iss.Long, time, temp, humidity, pressure`
- **Interval**: 10 minutes (600,000 ms)
- **Location**: Lines 9-28

### Derdio experiment 1.py
- **Purpose**: Simple infinite loop sensor test
- **Features**: Reads humidity, temperature, pressure every 2 minutes
- **Display rotation**: Set to 270 degrees for ISS orientation
- **Location**: Lines 1-21

### Experiment Data 1.py
- **Purpose**: Continuous data collection with ISS orbital position
- **Features**: Infinite loop with file flushing for data safety
- **Comments**: Czech language
- **Interval**: 2 minutes (120,000 ms)
- **Location**: Lines 1-36

### env_sensors.py
- **Purpose**: Comprehensive sensor logging including CPU temperature
- **Features**: Logs temperature from humidity sensor, pressure sensor, and CPU
- **Output**: `tempLog.csv`
- **Interval**: 5 seconds (5,000 ms)
- **Location**: Lines 1-38

## Dependencies

### Required Hardware
- Raspberry Pi (any model with GPIO)
- Sense HAT (LED matrix, joystick, environmental sensors, IMU)

### Python Libraries
```python
from sense_hat import SenseHat  # Core sensor interface
import ephem                     # Satellite orbital calculations
import time                      # Time operations
import datetime                  # Date/time formatting
```

### Installation
```bash
# On Raspberry Pi
sudo apt-get install sense-hat
pip install ephem
```

## Development Conventions

### Code Style
- **Language**: Python 2/3 compatible
- **Comments**: Mix of English and Czech in some files
- **Naming**: CamelCase for variables (e.g., `DerdioLog`, `cpuTemp`)

### Timing Pattern
All scripts use a millisecond sleep lambda:
```python
msleep = lambda x: time.sleep(x / 1000.0)
```

### Data Output Format
- **File format**: CSV with semicolon (`;`) delimiter
- **Time format**: UTC in `YYYY-MM-DD HH:MM:SS` format
- **Always flush**: Call `file.flush()` after writes to prevent data loss

### ISS Position Tracking
Uses TLE (Two-Line Element) data via `ephem` library:
```python
iss = ephem.readtle("ISS (ZARYA)",
    "1 25544U 98067A   19043.42555361...",
    "2 25544  51.6412 261.6420...")
iss.compute()
```
**Note**: TLE data in scripts is from 2019 and should be updated for current experiments.

## Key Patterns for AI Assistants

### When Modifying Code
1. Preserve the semicolon CSV delimiter format for data compatibility
2. Maintain UTC time format for ISS experiment consistency
3. Keep `flush()` calls after file writes
4. Use finite loops for production ISS scripts (max ~3 hours runtime)

### Common Issues
- **Deprecation warning**: `if i is 16:` should use `==` instead of `is` for value comparison
- **File not closed**: Infinite loops prevent proper file closure - use `flush()` pattern
- **TLE data staleness**: Orbital elements need periodic updates from NORAD

### Testing Without Hardware
The `sense_hat` library requires actual hardware. For development:
- Use Sense HAT emulator: https://trinket.io/sense-hat
- Or mock the SenseHat class for unit testing

## Git Workflow

- **Branch naming**: Feature branches should be descriptive
- **Commits**: Small, focused commits with clear messages
- **Data files**: `.csv` output files should not be committed (add to `.gitignore` if needed)

## Quick Reference

| Script | Loop Type | Interval | Output File |
|--------|-----------|----------|-------------|
| Derdio.py | Finite (16x) | 10 min | DerdioLog.csv |
| Derdio experiment 1.py | Infinite | 2 min | Console only |
| Experiment Data 1.py | Infinite | 2 min | DerdioLog.csv |
| env_sensors.py | Infinite | 5 sec | tempLog.csv |
