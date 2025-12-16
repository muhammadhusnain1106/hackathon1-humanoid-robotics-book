# Module 2: The Digital Twin (Gazebo & Unity)

## Learning Objectives

- Understand the concept of Digital Twins in Physical AI.
- Build and simulate humanoid robots in Gazebo.
- Apply physics laws (gravity, friction, collisions).
- Simulate real-world sensors (LiDAR, Depth Camera, IMU).
- Use Unity for high-fidelity visualization and human-robot interaction.
- Prepare robots for sim-to-real transfer.

## Key Topics

- **What is a Digital Twin in Robotics:** Definition and importance.
- **Gazebo architecture and simulation pipeline:** Understanding the core components.
- **Physics engines and real-world constraints:** Implementing realistic physics.
- **URDF vs SDF for simulation:** Choosing the right robot description format.
- **Sensor simulation:** LiDAR, RGB-D Cameras, IMU.
- **Noise modeling and sensor realism:** Making simulations more realistic.
- **Unity basics for robotics visualization:** Setting up scenes and models.
- **Gazebo ↔ ROS 2 integration:** Connecting simulation with the robotics framework.
- **Simulation time vs real time:** Understanding time synchronization.
- **Sim-to-real challenges and best practices:** Bridging the gap between simulation and reality.

## Hands-On Labs & Exercises

- Setup Gazebo with ROS 2 (Humble/Iron).
- Import humanoid URDF into Gazebo.
- Create a simulated room environment.
- Add gravity, collisions, and joint limits.
- Attach LiDAR and depth camera sensors.
- Visualize sensor data in RViz.
- Build a Unity-based visualization scene.
- Sync Gazebo simulation with ROS 2 nodes.

## Software & Hardware Requirements

- **OS:** Ubuntu 22.04 LTS
- **ROS 2:** Humble or Iron
- **Gazebo:** (Fortress / Garden)
- **Unity Hub + Unity Robotics packages**
- **GPU:** NVIDIA RTX 3060 (minimum), RTX 4070+ recommended
- **RAM:** 32GB minimum (64GB recommended)

## Expected Student Outcomes

- Ability to design and run physics-accurate robot simulations.
- Confidence in working with Gazebo and Unity.
- Understanding of sensor realism and limitations.
- Readiness for NVIDIA Isaac and advanced perception modules.

## Integration with Other Modules

- Feeds robot models into Module 3 (NVIDIA Isaac).
- Provides simulated data for Module 4 (Vision-Language-Action).
- Supports humanoid locomotion testing for Module 5.
- Enables conversational interaction visualization for Module 6.

## Capstone Preparation

- Digital twin environment ready for autonomous humanoid testing.
- Simulated obstacles, rooms, and objects for navigation and manipulation.
