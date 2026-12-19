# Cosmos in Motion

## Project Overview

Cosmos in Motion is an interactive ASCII art project that explores the relationship between mathematics, programming, and nature.

The project features a colorful cosmos flower that continuously rotates in three-dimensional space. Unlike traditional frame-based animation, the artwork is procedurally generated using mathematical calculations and JavaScript.
The project combines ASCII and Unicode characters to create a digital representation of a flower without relying on external graphics or animation libraries.

## Project Objective

Develop a dynamically generated flower while exploring mathematical geometry, procedural animation, three-dimensional rendering and web accessibility.

## Functional Requirements

- Generate a cosmos flower using ASCII and Unicode characters.
- Calculate character positions dynamically.
- Generate eight petals around a central point.
 - Rotate the flower continuously in three-dimensional space.
- Apply different colors to individual flower components.
- Create the illusion of depth and perspective.
- Implement depth buffering to manage overlapping characters.
- Apply depth-based shading.
- Generate tapered leaves procedurally.
- Render smooth animation frames.
- Allow users to pause and resume the animation.
- Respect the user's reduced-motion preference.
- Support keyboard navigation.
- Provide an accessible description of the artwork.
- Adapt the artwork to different viewport sizes.

## Visual Requirements

- Deep midnight-purple gradient background.
- Soft pink petals with lighter highlights and darker shadows.
- Golden-yellow center.
- Sage-green stem and leaves.
- Monospace typography.
- Centered artwork.
- Smooth rotational movement.
- Consistent character spacing and alignment.
- Minimal animation control button.
- Visible keyboard focus indicator.
## Technologies

- HTML5 — Page structure and semantic elements.
- CSS3 — Styling, typography, responsive layout, and focus indicators.
- JavaScript — Procedural generation, mathematical calculations, rendering, animation, and user interaction.

No external frameworks or animation libraries were used.

## Learning Journal
JavaScript Concepts
| Concept | Application |
|---|---|
| Variables and constants | Store dimensions, colors, and coordinates. |
| Arrays | Store generated flower points. |
| Functions | Create reusable logic. |
| Conditional statements | Control animation behavior. |
| Boolean toggling  | Switch between paused and running animation states. |
| Nested loops      | Generate geometry and access individual grid cells. |
| Template literals | Insert character and color values into HTML strings.|
| DOM manipulation  | Update the rendered artwork and button labels.      |
| Event listeners   | Respond to user interaction with the animation button.|
| Animation frame scheduling | Schedule and cancel animation frames. |

### Mathematical Concepts
| Concept | Application |
|---|---|
| Cartesian coordinates         | Determing the character positions within the rendering grid. |
| Three-dimensional coordinates | Using X, Y, and Z values to place positions on the grid. |
| Degrees and radians           | Understand the measurements and rotations of each point. |
| Sine and cosine               | Generate circles, petals, leaves, and rotational movement.|
| Polar geometry                | Generate the petals around a central point. |
| Aspect ratio compensation     | Account for the proportions of monospace characters. |
| Perspective projection        | Create the illusion of distance and depth. |
| Depth buffering               | Determine which character is visible when points overlap. |
| Sampling intervals            | Increase geometric details by generating points at smaller intervals. |
| Math Round                    | Convert calculated coordinates into usable positions. |
| Offsets                       | Generate thickness and position characters relative to a starting point. |
| Normalized progress           | Represent progress along a leaf using values between zero and one. |


### Web Acessibility
This project introduces accessibility practices that support different user needs.

- Semantic HTML buttons.
- Keyboard navigation using Tab, Enter, and Space.
- Visible keyboard focus indicators.
- Descriptive ARIA labels.
- User-controlled animation.
- Detection of system-level reduced-motion preferences.

This was introduced due to the motion of the flower, users who prefer reduced motion can view the staionary artwork without automatically starting the animation. 
## Development Progress


### Phase 1 — Planning
- [x] Define project concept.
- [x] Establish visual direction.
- [x] Create project files.
- [x] Complete initial documentation.

### Phase 2 — HTML and CSS
- [x] Create HTML structure.
- [x] Connect CSS and JavaScript files.
- [x] Create the rendering area.
- [x] Apply initial styling.

### Phase 3 — Mathematical Foundations
- [x] Understand Cartesian coordinates.
- [x] Understand degrees and radians.
- [x] Explore sine and cosine.
- [x] Generate a circle using JavaScript.
- [x] Generate radial petal geometry.

### Phase 4 — Procedural Generation
- [x] Generate the flower center.
- [x] Generate petals.
- [x] Generate the stem and leaves.
- [x] Store geometry as objects within an array.
- [x] Render ASCII characters dynamically.

### Phase 5 — Three-Dimensional Animation
- [x] Explore three-dimensional coordinates.
- [x] Implement rotation.
- [x] Implement perspective projection.
- [x] Implement depth handling.
- [x] Implement continuous animation.

### Phase 6 — Visual Refinement and Accessibility
- [x] Apply colors.
- [x] Implement depth-based shading.
- [x] Refine flower geometry.
- [x] Adjust animation speed.
- [x] Refine petal geometry.
- [x] Detect reduced-motion preferences.
- [x] Support keyboard interaction.
- [x] Implement animation frame cancellation.
- [x] Implement pause and resume controls.
- [x] Establish animation speed.

### Phase 7 — Testing and Deployment
- [x] Test animation behavior.
- [x] Test responsive layout.
- [x] Review rendering performance.
- [x] Complete learning journal.

### Project Demonstration
![Cosmos in Motion Demonstration](assets/cosmo.gif)

### Screenshots
![Front View](assets/cosmo-front.png)
![Side View](assets/cosmo-side.png)
![Dark View](assets/cosmo-in-dark-background.png)

