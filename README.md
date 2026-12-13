# Amer Karim — Clutch Torque (عزم القابض الاحتكاكي)

An Arabic mechanical-engineering page: the torque a friction clutch carries, the power that torque transmits at a given speed, and the cone clutch that multiplies the same torque by 1/sin α. Belt and Pulley Drives and Chain Drives move power between shafts that stay apart; a clutch is the coupling that can be let slip, and its torque was the gap.

Live page: https://amerkarim8.github.io/Amer-Karim-Clutch-Torque/

## What it does

**Card 1 — the torque the clutch carries.** With friction coefficient μ, clamping force W, n friction surfaces and mean radius rₘ = (rₒ + rᵢ)/2,

    T = μ W n rₘ

The page reports the torque, the mean radius and the friction area π(rₒ² − rᵢ²). The defaults, μ = 0.3, 2000 N, two surfaces, 120 mm and 80 mm, give 120 N·m at a mean radius of 100 mm.

**Card 2 — the power that torque carries.** At N rpm the angular speed is ω = 2πN/60 and

    P = T ω

120 N·m at 1500 rpm is 157.08 rad/s and 18.85 kW.

**Card 3 — the cone clutch.** A friction face on a cone of semi-angle α carries

    T = μ W n rₘ / sin α

so it multiplies the flat-plate torque by 1/sin α. The same clutch on a 12.5° cone gives 554.43 N·m, 4.62 times the flat one, for the same clamping force.

## Refusals (all in Arabic)

- A friction coefficient of zero or less, or above 1.
- A clamping force, torque or speed of zero or less.
- A friction surface count that is not a whole number of 1 or more.
- An inner radius equal to or larger than the outer radius.
- A cone angle of zero or more than 90 degrees.
- Anything that is not a number.

## Limits

- The uniform-wear mean radius (rₒ + rᵢ)/2, not the uniform-pressure radius 2(rₒ³ − rᵢ³)/(3(rₒ² − rᵢ²)). The two differ by a few per cent, and the page does not offer the second.
- One clutch, steady state. No slip heat, no fade, no wear allowance, no spring force curve and no centrifugal effect on the friction coefficient.
- The friction coefficient is an input, not a table. The page does not look up μ for a pair of materials, and it does not warn that μ falls as the surfaces heat.
- No check against the engine torque or a safety factor: the page says what the clutch carries, not whether that is enough for a given engine.
- A cone clutch is treated as a simple cone. No multiple cones, no cone with a different inner and outer radius along the face, and no self-locking check.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.