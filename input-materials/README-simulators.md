# Device Behavior Simulator Framework

A comprehensive framework for developing simulators for analytical instruments supported by the MAST system. It aims to enable rapid development of instrument simulators by presenting virtual instruments to MAST while separating the technical connectivity layer from the behavioral simulation layer.

## Overview

The Device Behavior Simulator Framework provides an architecture for simulating various analytical instruments that interface with the MAST system. It consists of three main components:
### Main components

```mermaid
graph LR
    MAST[MAST System]
    
    subgraph "Simulator Components"
        IL[Instrument Listeners<br>Listeners/Nova2Listener<br>Listeners/bioht_listener]
        DBS[Device Behavior Simulator<br>Core Engine]
        UI[Device Simulator Web UI]
    end
    
    MAST <--Protocol-specific<br>communication--> IL
    IL --REST API--> DBS
    DBS --WebSocket events--> IL
    DBS --WebSocket events--> UI
    UI --REST API--> DBS
    
    style IL fill:#d5f5e3,stroke:#1e8449
    style DBS fill:#d4e6f1,stroke:#2874a6
    style UI fill:#f9e79f,stroke:#d35400
    style MAST fill:#f2f3f4,stroke:#17202a
  ```
### Component responsibilities & features
| Component | Description | Features |
|-----------|-------------|----------|
| **Instrument Listeners** <br>(`<InstrumentType>Listener`) | Protocol-specific connectors that present virtual instruments to MAST | • Implements instrument communication protocols (OPC UA for Nova2, RS-232 for BioHT)<br>• Presents itself to MAST as if it were a real instrument<br>• Translates between MAST protocol communications and the simulator API<br>• Examples: `Listeners/Nova2Listener`, `Listeners/bioht_listener` |
| **Device Behavior Simulator** | Core simulation engine that manages instrument behavior via state machines | • Built on [Sismic](https://sismic.readthedocs.io/en/latest/) state machine framework<br>• YAML-based state machine definitions <br>• Multiple behavior definitions per instrument possible<br>• Configurable context variables<br>• Plugin-based architecture<br>• REST API and WebSocket interfaces |
| **Device Simulator Web UI** | Browser-based control interface for simulators | • Modern web-based interface<br>• Real-time state machine visualization<br>• Configuration of instrument states and data<br>• Event monitoring<br>• Accessible through any web browser |

### Code Structure
| Directory/Module | Purpose | Key Components |
|-----------------|---------|----------------|
| `/` (root folder) | Project configuration and execution scripts | • `docker-compose.yml` - Container orchestration for all services<br>• `install-test-dependencies.ps1` - Test environment setup script<br>• `run_local.ps1` - Local simulator execution script<br>• `run_web_ui.ps1` - Local web UI execution script<br>• `setup.py` - Project packaging and metadata for the root project/workspace<br>• `pytest.ini` - Pytest configuration |
| `/Listeners/Nova2Listener` | OPC UA listener for Nova2 | • `opcua_server.py` - Main OPC UA server logic<br>• `namespace_mgmt/` (e.g., `namespace_manager.py`) - OPC UA namespace and object model management<br>• `config/manifest.json` - Listener manifest, defines mappings and OPC UA structure<br>• `config.py` - Loads listener configuration<br>• `simulator_client.py` - Client for interacting with the DeviceBehaviorSimulator API<br>• `subscription_handler.py` - Manages OPC UA subscriptions<br>• `run_nova2.ps1` - Local execution script for this listener<br>• `Dockerfile` - Container definition for running the listener in Docker<br>• `setup.py` - Packaging script for the Nova2Listener module |
| `/Listeners/bioht_listener` | RS-232 listener for BioHT | • `main.py` - Main BioHT listener logic, including serial communication and command processing<br>• `line_codes/` - Implementation of the BioHT specific RS-232 protocol commands and responses<br>• `block.py` - Defines classes (`Block`, `BlockHeader`) for parsing and constructing BioHT protocol messages, including header, data lines (line codes), and checksums.<br>• `simulator_client.py` - Client for DeviceBehaviorSimulator API<br>• `bioht_config.json` - Configuration file for the BioHT listener<br>• `utils/biohtutils.py` - BioHT specific utility functions<br>• `setup.py` - Packaging script for the BioHT listener module |
| `/DeviceBehaviorSimulator` | Core simulation engine | • `src/device_behavior_simulator/run.py` - Main entry point for the simulator service<br>• `src/device_behavior_simulator/main/app.py` - Flask application setup for the simulator API<br>• `src/device_behavior_simulator/main/simulation_mgmt_api.py` - REST API implementation for managing simulations<br>• `src/device_behavior_simulator/main/websocket_broadcaster.py` - WebSocket server for broadcasting events<br>• `src/device_behavior_simulator/main/device_simulation_service.py` - Core service managing state machines (Sismic) and simulation logic<br>• `src/device_behavior_simulator/main/instrument_plugin_loader.py` - Loads and manages instrument plugins<br>• `src/device_behavior_simulator/specs/device_simulation_api.yaml` - OpenAPI specification for the simulator API<br>• `src/device_behavior_simulator/common/` - Folder for common utilities, constants, or data models used within the simulator<br>• `DeviceBehaviorSimulator/Dockerfile` - Container definition for this service |
| `/InstrumentPluginBase` | Base classes for instrument plugins | • `src/instrument_plugin_base/base_instrument_plugin.py` - Abstract base class (interface) for all instrument plugins<br>• `src/instrument_plugin_base/base_instrument.py` - Base class for instrument state and behavior, managing data, configuration, and loading statechart definitions.<br>• `src/instrument_plugin_base/plugin_manifest.py` - Pydantic model for plugin manifest files (`manifest_data.json`)<br>• `src/instrument_plugin_base/base_instrument_data_service.py` - Base class for instrument-specific data handling services<br>• `src/instrument_plugin_base/mongo_db_service.py` - Base service for plugins interacting with MongoDB<br>• `src/instrument_plugin_base/interfaces/` - Directory for any other common interfaces or abstract classes |
| `/InstrumentPlugins` | Instrument-specific plugins | • `src/instrument_plugins/<instrument_name>/<instrument_name>_plugin.py` - Main plugin logic (e.g., `nova2_plugin.py`)<br>• `src/instrument_plugins/<instrument_name>/<instrument_name>_instrument.py` - Implements instrument-specific actions and periodic behaviors, interacting with its state data and the simulation engine (e.g., `nova2_instrument.py`).<br>• `src/instrument_plugins/<instrument_name>/<instrument_name>_data_service.py` - Data persistence logic (e.g., `nova2_data_service.py`)<br>• `src/instrument_plugins/<instrument_name>/manifest_data.json` - Defines plugin metadata and entry points<br>• `src/instrument_plugins/<instrument_name>/behavior_definitions/*.yaml` - YAML files defining state machine behaviors<br>• `src/instrument_plugins/<instrument_name>/instr-data-schema.json` - JSON schema for instrument data validation<br>• `src/instrument_plugins/<instrument_name>/initial-instr-data.json` - Default initial data for the instrument state |
| `/DeviceSimulatorWebUI` | User interface application | • `frontend/src/index.js` - Main entry point for the React frontend application, renders `App.js`<br>• `frontend/src/App.js` - Root React component; orchestrates UI layout, views (diagrams, logs, controls), and state management<br>• `frontend/src/components/` - Directory for reusable React UI components (e.g., `SvgDiagram.js`, `WebSocketLog.js`, `EventButtons.js`)<br>• `frontend/src/services/api.js` - Frontend client for communicating with backend APIs (UI backend & simulator)<br>• `frontend/src/context/WebSocketContext.jsx` - Manages WebSocket connection, subscriptions, and dispatches events for real-time updates<br>• `frontend/src/config.js` - Frontend configuration for API endpoints, WebSocket URLs, and feature flags<br>• `frontend/public/index.html` - The main HTML page that hosts the React application<br>• `frontend/package.json` - Defines frontend dependencies and scripts (npm/yarn)<br>• `backend/app/__init__.py` - Main Flask application for the Web UI's backend; serves frontend, can proxy APIs<br>• `backend/app/svg_utils.py` - Backend utility for generating and highlighting state machine SVG diagrams (from PlantUML)<br>• `backend/requirements.txt` - Python dependencies for the Web UI backend<br>• `DeviceSimulatorWebUI/backend.Dockerfile` - Container definition for the backend service<br>• `DeviceSimulatorWebUI/frontend.Dockerfile` - Container definition for the frontend service |
| `/SharedLibs/SimulatorApiClient` | A shared client library for simulator API | • `simulator_api_client/client.py` - Main API client class (HTTP and WebSocket communication)<br>• `simulator_api_client/decorators.py` - Decorators for simpler event handling and callbacks<br>• `examples/` - Directory for usage examples (currently a placeholder or has basic setup)<br>• `setup.py` (in `/SharedLibs/SimulatorApiClient/`) - Packaging script for distributing the client library |
| `/mongodb` | Database configuration and data storage | • `Dockerfile` (in `/mongodb/`) - Defines the MongoDB service image, used by root `docker-compose.yml`<br>• `init-mongo.js` (in `/mongodb/`) - Script for database and collection initialization on first run<br>• Data storage managed by Docker volume (`mongodb_data:/data/db`) as defined in root `docker-compose.yml` |

## Graphical Interface

The web-based Device Simulator UI provides an intuitive interface for monitoring and controlling instrument simulations:

![Web-Based Device Simulator UI](docs/imgs/simulators_ui.png)

## Running the Simulator(s)

- The Device Behavior Simulator & Listeners can be run using either via **Docker** or **directly** on your machine (see detailed instructions below).
 - For **fully dockerized simulators**, e.g. Nova2, the recommended way is to run apps via Docker:
    - this will run all the required components with a single command: 
      - **DeviceBehaviorSimulator**, 
      - the **Simulator Listener** and 
      - the **WebUI** (optional, but will give you visibility on what's happening within the simulator and allow to tweak the simulator behavior via the context variables)
- For the **simulators with non-dockerized listeners**, e.g. BioHT, there are 2 possible ways to run the simulator:
  - Option 1: run the **DeviceBehaviorSimulator** and the **WebUI** via Docker, then run the **Simulator Listener** directly, or
  - Option 2: run all apps directly

### Running the apps via Docker

For production or isolated testing environments, Docker deployment is recommended. 

1. **Navigate to Project Root:**
   
   First, ensure you're in the root directory of the project:
   ```powershell
   cd C:\path\to\<root_folder>
   ```
   
   All Docker commands should be run from this location.

2. Configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   # Specifically set INSRTUMENT_TYPE to the instrument you want to simulate:
   # - e.g. INSTRUMENT_TYPE=bioht
   ```

3. Build and start all services:
   ```bash
   docker-compose build
   docker-compose up -d
   ```

3.1 *(Optional) Run the listener locally:*
  - *if the listener is not dockerized e.g. for BioHT:*
    - *run the listener locally: e.g. see  [bioht_listener/README.md](Listeners/bioht_listener/README.md) for instructions*

4. Access the Web UI:
   ```
   http://localhost:3000
   ```

5. Stop all services when finished:
   ```bash
   docker-compose down
   ```

### Running the apps directly

- For development purposes, you can run the applications directly on your local machine without Docker.
- Detailed instructions for running directly the  Device Simulator and Web UI are available in [README-RUN-LOCAL.md](README-RUN-LOCAL.md).
- To run directly the specific Instrument Listeners, see the README files for specific instruments:

| Instrument | Protocol | Documentation |
|------------|----------|---------------|
| Nova2      | OPC UA   | [Nova2Listener/README.md](Listeners/Nova2Listener/README.md) |
| BioHT      | RS-232   | [bioht_listener/README.md](Listeners/bioht_listener/README.md) |

## Running the Tests

You can run the unit tests using any of the following commands from the project root directory:

1. **Navigate to Project Root:**
   
   First, ensure you're in the root directory of the project:
   ```powershell
   cd C:\path\to\<root_folder>
   ```
   
   All test commands should be run from this location to ensure proper path resolution.

2. **Setup Testing Environment:**
   
   Run the PowerShell script to create a virtual environment and install all required test dependencies:
   ```powershell
   .\install-test-dependencies.ps1
   ```
   
   This script mirrors the same environment used in CI/CD pipelines, ensuring consistent test execution.

3. **Running Tests:**

   After setting up the environment, run tests using any of these commands:
   
   Run all tests with verbose output:
   ```powershell
   pytest -v
   ```

   Run tests for a specific component:
   ```powershell
   pytest Listeners/Nova2Listener/tests/ -v
   pytest DeviceBehaviorSimulator/tests/ -v
   pytest InstrumentPluginBase/tests/ -v
   ```

   Run tests with coverage report:
   ```powershell
   pytest --cov=. --cov-report=html
   ```

   Run tests and generate HTML report:
   ```powershell
   pytest --html=test-report.html
   ```

### Common Issues
- If you encounter import errors, ensure you've run the `install-test-dependencies.ps1` script
- If you see event loop warnings, these are expected and don't affect test functionality
- If you encounter conflicts with `python-dotenv` versions, this is a known issue between components but doesn't affect functionality

### Test Reports
- Coverage reports are generated in the `htmlcov/` directory
- HTML test reports are generated as specified in the command (e.g., `test-report.html`)

## Architecture

### Architecture Overview Diagram

```mermaid
graph TB
    subgraph "<b>MAST system</b>"
        style Ignition fill:#eee,stroke:#333,stroke-width:2px
        subgraph "Ignition"
            Other_Modules["Other Ignition Modules"]
            Instrument_Modules["Instrument Modules"]
        end
        Mast_Client[Mast_Client]
        style MAST_Connectors fill:#eee,stroke:#333,stroke-width:2px
        subgraph "MAST_Connectors"
            MNova2["Nova2 Connection<br>(OPC UA)"]
            MBioHT["BioHT Connection<br>(RS-232)"]
            MOther["Other Connections<br>(Various Protocols)"]
        end
    end

    subgraph "<b>Instrument Listeners</b>"
        Nova2L["Nova2 Listener<br>(Virtual Nova2)"]
        BioHTL["BioHT Listener<br>(Virtual BioHT)"]
        OtherL["..  Other Listeners"]
    end

    subgraph "<b>Device Behavior Simulator</b>"
        subgraph "Simulator API"
            API["REST API"]
            WS["WebSocket Broadcaster"]
        end
        Core["Core Simulator<br>State Machine Engine"]
        subgraph "Instrument_Plugins"
            Nova2P["Nova2 Plugin"]
            BioHTP["BioHT Plugin"]
            OtherP["Other Plugins"]
        end
        DB[(Instrument State & Config<br>Storage)]
    end

    subgraph "Device Simulator UI"
        direction TB
        SimUI["Web-Based Device Simulator UI"]
    end

    Legend["Connection Types:<br/>→ REST API (Blue)<br/>→ WebSocket Events (Green)<br/><--> Protocol Specific (Black)<br/>→ Internal (Purple)"]
    style Legend fill:#fff,stroke:#333,stroke-width:1px

    %% MAST connections to virtual instruments
    Instrument_Modules <--> MNova2
    Instrument_Modules <--> Mast_Client
    Mast_Client <--> MBioHT
    MNova2 <--> Nova2L
    MBioHT <--> BioHTL
    MOther <--> OtherL

    %% Connections between listeners and simulator
    Nova2L --> API
    BioHTL --> API
    OtherL --> API
    WS --> Nova2L
    WS --> BioHTL
    WS --> OtherL

    %% Internal simulator connections
    API --> Core
    Core --> WS
    Core --> Nova2P
    Core --> BioHTP
    Core --> OtherP
    Core <--> DB

    %% UI connections - now from the main UI component
    SimUI --> API
    WS --> SimUI

    %% Styling
    classDef mast fill:#eee,stroke:#333,stroke-width:2px
    classDef primary fill:#f9f,stroke:#333,stroke-width:2px
    classDef secondary fill:#bbf,stroke:#333,stroke-width:2px
    classDef tertiary fill:#dfd,stroke:#333,stroke-width:2px
    
    class MAST,MNova2,MBioHT,MOther,Ignition,Other_Modules,Instrument_Modules,Mast_Client,Expected_Instruments mast
    class API,WS,Core,DB,SimUI primary
    class Nova2P,BioHTP,OtherP,Nova2L,BioHTL,OtherL tertiary
```

### Component Separation

The separation between technical connectors (Listeners) and behavior simulation (Device Behavior Simulator) provides several advantages:

1. **Modularity**:
   - New instrument types can be simulated by implementing only the protocol-specific listener
   - For simple instrument integrations, Behavior definitions can be reusable across different virtual instruments
     - (e.g. see the default behavior for the Nova2 instrument - it's pretty generic and some other instruments can reuse it)
   - UI remains consistent regardless of simulated instrument type, accessible through any web browser

2. **Maintainability**:
   - Protocol changes in MAST only affect the respective listener
   - Behavior modifications don't require changes to protocol handling
   - Clear separation of concerns

3. **Testing**:
   - Listeners can be tested independently of behavior
   - Behaviors can be tested without protocol complexity
   - MAST integration can be tested without real instruments

### Integration Flows

1. **MAST to Listener**:
   - Listeners present themselves as virtual instruments to MAST
   - Handle all protocol-specific communications as if they were real instruments
   - Convert MAST commands to internal API calls
   - Don't handle behavior, don't manage state 
     - they propagate this logic to Device Behavior Simulator

2. **Simulator to Plugin**:
   - Core simulator manages state machine execution
   - Plugins provide instrument-specific behavior implementations
   - Events trigger state transitions and data updates
   - WebSocket notifications for state changes

3. **Web UI to Simulator**:
   - Direct interaction with simulator API via HTTP
   - Real-time state visualization through WebSockets
   - Configuration management through RESTful endpoints
   - Event monitoring and logging in browser

## Developing a New Instrument Simulator

To add support for a new instrument type:

1. **Create a New Listener**:
   For examples of listener implementations, see:
   - `Listeners/Nova2Listener/` - OPC UA protocol implementation for Nova2
   - `Listeners/bioht_listener/` - RS-232 protocol implementation for BioHT

   These implementations demonstrate:
   - Protocol-specific communication handling
   - Translation between instrument protocols and simulator API
   - Configuration management
   - Testing approaches

2. **Implement a Simulator Plugin**:
   Create a new plugin in the `InstrumentPlugins/src/instrument_plugins` directory following this structure (using Nova2 as example):
   ```
   nova2/
   ├── __init__.py
   ├── nova2_plugin.py          # Main plugin implementation
   ├── nova2_instrument.py      # Instrument state and data model
   ├── nova2_data_service.py    # Data management and validation
   ├── manifest_data.json       # Plugin metadata and configuration
   ├── initial-instr-data.json  # Initial instrument state
   ├── instr-data-schema.json   # JSON schema for instrument data
   └── behavior_definitions/    # State machine definitions
       ├── __init__.py
       ├── default.yaml        # Default behavior
       ├── nova2_behavior.yaml # Instrument-specific behavior
       └── alternative.yaml    # Alternative test scenarios
   ```

   Key files and their purposes:

   1. **nova2_plugin.py**:
      - Implements `InstrumentBasePlugin`
      - Handles plugin lifecycle (init, start, stop)
      - Manages instrument state and behavior
      - Processes commands and events

   2. **nova2_instrument.py**:
      - Defines instrument data model
      - Implements state validation
      - Manages instrument configuration
      - Handles instrument-specific logic

   3. **nova2_data_service.py**:
      - Manages data persistence
      - Implements data validation
      - Handles data transformations
      - Provides data access methods

   4. **manifest_data.json**:
      ```json
      {
          "instrument_type": "nova2",
          "display_name": "Nova2 Instrument",
          "python_module": "instrument_plugins.nova2",
          "plugin_file": "nova2_plugin.py",
          "version": "1.0.0",
          "description": "Nova2 instrument plugin for the DeviceBehaviorSimulator",
          "author": "MAST Team",
          "default_behavior": "default",
          "instrument_implementation": "nova2_instrument.py",
          "data_service_implementation": "nova2_data_service.py",
          "schema_file": "instr-data-schema.json",
          "initial_data_file": "initial-instr-data.json",
          "behaviors": [
              {
                  "name": "default",
                  "file": "behavior_definitions/default.yaml",
                  "description": "Default Nova2 behavior"
              }
          ]
      }
      ```

   5. **behavior_definitions/default.yaml**:
      ```yaml
      statechart:
      name: Nova 2 Behavior Definition
      description: |
        This is a nova 2 behavior definition.
      preamble: |
        # Default values that can be overridden through context
        presample_period = setdefault('presample_period', 5)
        processsample_period = setdefault('processsample_period', 7)
        aftersample_period = setdefault('aftersample_period', 3)
      root state:
        name: active
        initial: idle
        states:
          - name: idle
            transitions:
              - event: PRESAMPLE_REQUEST
                target: presample_request_received 
          - name: presample_request_received
            transitions:
              - guard: after(presample_period)
                target: presample_request_confirmed
                action: |
                  instrument.set_ready_for_sample()     
          - name: presample_request_confirmed
            transitions:
              - event: PROCESS_SAMPLE_REQUEST
                target: processsample_request_received         
          - name: processsample_request_received
            transitions:
              - guard: after(processsample_period)
                target: sample_processed
                action: |
                  instrument.set_sample_aspirated()         
          - name: sample_processed
            transitions:
              - guard: after(aftersample_period)
                target: idle
                action: |
                  print(f"Transitioning from sample_processed to idle")
      ```

   See the Nova2 plugin implementation in `InstrumentPlugins/src/instrument_plugins/nova2/` for complete examples of each file.

3. **Define State Machines and Behaviors**:
   - Create YAML state machine definitions for different scenarios
   - For examples, see the BioHT state machine implementations in `InstrumentPlugins/src/instrument_plugins/bioht/behavior_definitions`:
     * `default.yaml` - Regular timing behavior, no delays
     * `delayed_response.yaml` - state machine with configurable delays for API responses

   The framework provides these key features for state machine development:

   1. **Multiple Behavior Definitions**:
      - Create different YAML files for various testing scenarios
      - Switch between behaviors at runtime
      - Share common states and transitions between behaviors

   2. **Context Variables**:
      - Define variables that influence state machine behavior
      - Expose variables through API for runtime modification
      - Use variables in guards and actions

   3. **Timing Control**:
      - Configure realistic delays for production testing
      - Define accelerated timings for quick tests
      - Create special timing for specific test scenarios

   4. **Plugin Integration**:
      - Access plugin data from state machine actions
      - Update plugin state based on transitions
      - Validate commands and data through plugin handlers

4. **Define Plugin Data Handlers**:
   - Implement instrument-specific data structures
   - Create command processors and validators
   - Define state update logic
   - Implement any required data transformations

## Device Simulator API & WS Definitions

### REST API Endpoints

The Device Behavior Simulator exposes the following REST endpoints (openAPI specs available under DeviceBehaviorSimulator\src\device_behavior_simulator\specs\device_simulation_api.yaml):

```
GET /health
- Health check endpoint
- Response: {"status": "ok"}

POST /events
- Send an event to the state machine
- Request: {"event": "event_name", ...additional_parameters}
- Response: {
    "active_states": ["state1", "state2"],
    "context": {},
    "time": timestamp,
    "state_entry_times": {},
    "current_behavior": "behavior_name"
  }

GET /state
- Get current state machine status
- Response: {
    "active_states": ["state1", "state2"],
    "context": {},
    "time": timestamp,
    "state_entry_times": {},
    "current_behavior": "behavior_name"
  }

GET /instrument
- Get current instrument data
- Response: {
    "instrument_id": "id",
    "instrument_type": "type",
    "name": "name",
    "status": "status",
    "config": {}
  }

POST /instrument/value
- Set instrument value using JSONPath
- Request: {"path": "jsonpath", "value": new_value}
- Note: Only updates existing leaf values

GET /available-events
- Get list of available state machine events
- Response: {"available_events": ["event1", "event2"]}

GET /behaviors
- Get available behavior definitions
- Response: {
    "available_behaviors": ["behavior1", "behavior2"],
    "current_behavior": "current"
  }

POST /behaviors
- Set current behavior
- Request: {"behavior": "behavior_name"}
- Response: {
    "message": "success/error message",
    "current_behavior": "new_behavior"
  }
```

### WebSocket Events

The simulator provides real-time updates through WebSocket connections at `/ws` (port = REST API port + 1).

#### Server-Sent Events:
```
state_changed
- Emitted when simulation state changes
- Data: {
    "event": "state_changed",
    "data": {
      "active_states": ["state1", "state2"],
      "context": {},
      "time": timestamp,
      "state_entry_times": {},
      "current_behavior": "behavior_name"
    }
  }

context_changed
- Emitted when context variables change
- Data: {
    "event": "context_changed",
    "data": {context_data}
  }

instrument_value_changed
- Emitted when instrument values update
- Data: {
    "event": "instrument_value_changed",
    "data": {updated_values}
  }
```

#### Client Subscription Messages:
```
Subscribe to State Updates:
{
  "event": "subscribe_state_updates",
  "data": {}
}

Subscribe to Instrument Updates:
{
  "event": "subscribe_instrument_updates",
  "data": {
    "instrument_id": "nova2-instrument"
  }
}

Connection Testing:
{
  "event": "ping",
  "data": {}
}
```

