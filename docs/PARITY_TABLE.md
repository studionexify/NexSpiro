# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)

Reference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: `npx vite-node tools/compare/parity.ts`.

**194 of 298 metrics within tolerance (65 %).**

| case | layers (ours/Orca) | filament length | time (simulated) | metrics in tolerance |
|---|---|---|---|---|
| a1 / cube | 100/100 | -1.14% | 3.2% | 12/13 |
| a1 / bridge | 90/90 | -0.98% | 0.46% | 12/14 |
| a1 / bridge + support | 90/90 | -14.89% | -21.14% | 9/16 |
| a1 / tower | 700/700 | -0.72% | 6.66% | 9/14 |
| a1 / vase | 450/450 | -4.6% | -18.8% | 9/14 |
| p1s / cube | 100/100 | -1.59% | 0.85% | 11/13 |
| p1s / bridge | 90/90 | -1.1% | 0.09% | 12/14 |
| p1s / bridge + support | 90/90 | -14.87% | -20.84% | 9/16 |
| p1s / tower | 700/700 | -0.76% | -14.57% | 8/14 |
| p1s / vase | 450/450 | -4.61% | -19.32% | 8/14 |
| u1 / cube | 100/100 | -1.68% | -6.1% | 10/14 |
| u1 / bridge | 90/90 | -1.42% | 2.37% | 12/15 |
| u1 / bridge + support | 90/90 | -0.07% | -18.56% | 9/17 |
| u1 / tower | 700/700 | -0.8% | -2.3% | 10/15 |
| u1 / vase | 450/450 | -4.58% | -24.17% | 8/15 |
| n4max / cube | 100/100 | -1.26% | -3.57% | 12/15 |
| n4max / bridge | 90/90 | 0.3% | -0.13% | 11/16 |
| n4max / bridge + support | 90/90 | -3.4% | -20.37% | 6/18 |
| n4max / tower | 700/700 | -2.64% | -2.13% | 10/15 |
| n4max / vase | 450/450 | -4.03% | -25.85% | 7/16 |

## Most frequent failures
- vol top surface mm3: 17 cases
- vol overhang wall mm3: 12 cases
- time s (simulated): 11 cases
- vol internal solid infill mm3: 10 cases
- filament mm: 8 cases
- vol sparse infill mm3: 8 cases
- vol bridge mm3: 7 cases
- travel mm: 6 cases
- time s (reported): 6 cases
- vol support mm3: 4 cases
- vol support interface mm3: 4 cases
- retractions: 4 cases
- vol bottom surface mm3: 4 cases
- vol skirt mm3: 2 cases
- vol outer wall mm3: 1 cases

## Detail
### a1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 63.978 | 64.279 | -0.47 | 3 |
| vol bridge mm3 | 93.147 | 92.77 | 0.41 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 591.444 | 591.451 | 0 | 3 |
| vol internal solid infill mm3 | 329.255 | 336.992 | -2.3 | 3 |
| vol outer wall mm3 | 579.695 | 579.695 | 0 | 3 |
| vol sparse infill mm3 | 1100.878 | 1124.008 | -2.06 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| filament mm | 1197.987 | 1211.856 | -1.14 | 2 |
| travel mm | 42237.298 | 46329.821 | -8.83 | 25 |
| retractions | 459 | 509 | -9.82 | 25 |
| time s (simulated) | 802.657 | 777.737 | 3.2 | 5 |

### a1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 22.16 | 22.672 | -2.26 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 678.132 | 675.061 | 0.45 | 3 |
| vol internal solid infill mm3 | 635.753 | 640.59 | -0.76 | 3 |
| vol outer wall mm3 | 703.185 | 700.341 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 584.621 | 597.169 | -2.1 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| filament mm | 1287.337 | 1300.024 | -0.98 | 2 |
| travel mm | 45379.781 | 46167.317 | -1.71 | 25 |
| retractions | 1101 | 1281 | -14.05 | 25 |
| time s (simulated) | 896.412 | 892.341 | 0.46 | 5 |

### a1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 22.16 | 22.672 | -2.26 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 678.132 | 675.061 | 0.45 | 3 |
| vol internal solid infill mm3 | 635.753 | 640.59 | -0.76 | 3 |
| vol outer wall mm3 | 703.185 | 700.341 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 584.621 | 597.169 | -2.1 | 3 |
| **vol support mm3** | 773.874 | 1357.05 | -42.97 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1629.202 | 1914.175 | -14.89 | 2 |
| travel mm | 48655.384 | 54499.945 | -10.72 | 25 |
| **retractions** | 1565 | 10413 | -84.97 | 25 |
| **time s (simulated)** | 1017.573 | 1290.377 | -21.14 | 5 |

### a1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 5.341 | 5.811 | -8.1 | 3 |
| **vol bridge mm3** | 8.55 | 8.851 | -3.41 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 1172.197 | 1171.868 | 0.03 | 3 |
| **vol internal solid infill mm3** | 29.693 | 31.439 | -5.56 | 3 |
| vol outer wall mm3 | 1229.185 | 1228.899 | 0.02 | 3 |
| vol skirt mm3 | 70.04 | 69.711 | 0.47 | 3 |
| vol sparse infill mm3 | 1074.547 | 1098.521 | -2.18 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| filament mm | 1517.226 | 1528.191 | -0.72 | 2 |
| travel mm | 257750.979 | 269769.536 | -4.46 | 25 |
| retractions | 7389 | 6442 | 14.7 | 25 |
| **time s (simulated)** | 4067.634 | 3813.701 | 6.66 | 5 |

### a1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 273.042 | 275.818 | -1.01 | 3 |
| vol bridge mm3 | 649.391 | 663.169 | -2.08 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 5884.836 | 5884.836 | 0 | 3 |
| **vol internal solid infill mm3** | 4886.159 | 6030.278 | -18.97 | 3 |
| vol outer wall mm3 | 5437.247 | 5555.78 | -2.13 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 28306.701 | 29362.287 | -3.6 | 3 |
| vol top surface mm3 | 467.459 | 473.472 | -1.27 | 3 |
| **filament mm** | 19156.041 | 20079.948 | -4.6 | 2 |
| travel mm | 196215.802 | 193106.083 | 1.61 | 25 |
| retractions | 2661 | 2609 | 1.99 | 25 |
| **time s (simulated)** | 5490.761 | 6762.432 | -18.8 | 5 |

### p1s / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 62.932 | 63.268 | -0.53 | 3 |
| vol bridge mm3 | 93.147 | 92.77 | 0.41 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 591.39 | 591.397 | 0 | 3 |
| vol internal solid infill mm3 | 327.154 | 336.992 | -2.92 | 3 |
| vol outer wall mm3 | 579.641 | 579.641 | 0 | 3 |
| **vol sparse infill mm3** | 1089.589 | 1124.008 | -3.06 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| filament mm | 1201.599 | 1221.049 | -1.59 | 2 |
| travel mm | 7286.265 | 8327.067 | -12.5 | 25 |
| retractions | 450 | 506 | -11.07 | 25 |
| time s (simulated) | 561.592 | 556.859 | 0.85 | 5 |

### p1s / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 21.115 | 21.601 | -2.25 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 677.97 | 674.9 | 0.45 | 3 |
| vol internal solid infill mm3 | 631.713 | 640.59 | -1.39 | 3 |
| vol outer wall mm3 | 703.024 | 700.18 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 584.372 | 597.169 | -2.14 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| filament mm | 1294.643 | 1309.102 | -1.1 | 2 |
| travel mm | 14071.705 | 15141.953 | -7.07 | 25 |
| retractions | 1096 | 1279 | -14.31 | 25 |
| time s (simulated) | 678.316 | 677.728 | 0.09 | 5 |

### p1s / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 21.115 | 21.601 | -2.25 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 677.97 | 674.9 | 0.45 | 3 |
| vol internal solid infill mm3 | 631.713 | 640.59 | -1.39 | 3 |
| vol outer wall mm3 | 703.024 | 700.18 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 584.372 | 597.169 | -2.14 | 3 |
| **vol support mm3** | 775.827 | 1357.05 | -42.83 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1637.32 | 1923.254 | -14.87 | 2 |
| travel mm | 17832.596 | 23448.564 | -23.95 | 25 |
| **retractions** | 1560 | 10411 | -85.02 | 25 |
| **time s (simulated)** | 788.354 | 995.86 | -20.84 | 5 |

### p1s / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.961 | 5.514 | -10.04 | 3 |
| **vol bridge mm3** | 8.55 | 8.851 | -3.41 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 1172.155 | 1171.826 | 0.03 | 3 |
| **vol internal solid infill mm3** | 28.946 | 31.439 | -7.93 | 3 |
| vol outer wall mm3 | 1229.143 | 1228.857 | 0.02 | 3 |
| vol skirt mm3 | 70.04 | 69.711 | 0.47 | 3 |
| vol sparse infill mm3 | 1073.74 | 1098.521 | -2.26 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| filament mm | 1526.045 | 1537.69 | -0.76 | 2 |
| **travel mm** | 11495.369 | 16244.403 | -29.23 | 25 |
| retractions | 7393 | 6440 | 14.8 | 25 |
| **time s (simulated)** | 2122.89 | 2484.958 | -14.57 | 5 |

### p1s / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 271.236 | 273.843 | -0.95 | 3 |
| vol bridge mm3 | 649.391 | 663.169 | -2.08 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 5884.794 | 5884.795 | 0 | 3 |
| **vol internal solid infill mm3** | 4882.144 | 6030.278 | -19.04 | 3 |
| vol outer wall mm3 | 5437.205 | 5555.736 | -2.13 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 28306.435 | 29362.287 | -3.6 | 3 |
| vol top surface mm3 | 467.459 | 473.472 | -1.27 | 3 |
| **filament mm** | 19163.133 | 20088.75 | -4.61 | 2 |
| **travel mm** | 36422.172 | 52792.971 | -31.01 | 25 |
| retractions | 2661 | 2554 | 4.19 | 25 |
| **time s (simulated)** | 4223.463 | 5234.752 | -19.32 | 5 |

### u1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 79.062 | 79.577 | -0.65 | 3 |
| vol bridge mm3 | 93.364 | 93.415 | -0.05 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 592.836 | 594.198 | -0.23 | 3 |
| vol internal solid infill mm3 | 328.959 | 338.59 | -2.84 | 3 |
| vol outer wall mm3 | 581.158 | 581.158 | 0 | 3 |
| **vol sparse infill mm3** | 1093.634 | 1128.665 | -3.1 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| filament mm | 1195.659 | 1216.094 | -1.68 | 2 |
| travel mm | 3675.5 | 4645.89 | -20.89 | 25 |
| retractions | 443 | 501 | -11.58 | 25 |
| **time s (simulated)** | 495.964 | 528.185 | -6.1 | 5 |
| **time s (reported)** | 494 | 549 | -10.02 | 5 |

### u1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 26.863 | 27.533 | -2.44 | 3 |
| **vol bridge mm3** | 269.093 | 278.81 | -3.49 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.524 | 679.647 | -0.02 | 3 |
| vol internal solid infill mm3 | 636.231 | 645.416 | -1.42 | 3 |
| vol outer wall mm3 | 704.808 | 701.964 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 20.749 | -28.57 | 3 |
| vol sparse infill mm3 | 588.262 | 603.504 | -2.53 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| filament mm | 1286.094 | 1304.599 | -1.42 | 2 |
| travel mm | 10428.261 | 11051.249 | -5.64 | 25 |
| retractions | 1094 | 1220 | -10.33 | 25 |
| time s (simulated) | 616.999 | 602.742 | 2.37 | 5 |
| time s (reported) | 614 | 643 | -4.51 | 5 |

### u1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 26.863 | 27.533 | -2.44 | 3 |
| **vol bridge mm3** | 269.093 | 278.81 | -3.49 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.524 | 679.647 | -0.02 | 3 |
| vol internal solid infill mm3 | 636.231 | 645.416 | -1.42 | 3 |
| vol outer wall mm3 | 704.808 | 701.964 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 20.749 | -28.57 | 3 |
| vol sparse infill mm3 | 588.262 | 603.504 | -2.53 | 3 |
| **vol support mm3** | 1462.005 | 1394.977 | 4.8 | 3 |
| **vol support interface mm3** | 94.601 | 120.157 | -21.27 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| filament mm | 1933.255 | 1934.518 | -0.07 | 2 |
| travel mm | 16547.696 | 19338.104 | -14.43 | 25 |
| **retractions** | 1862 | 10355 | -82.02 | 25 |
| **time s (simulated)** | 829.823 | 1018.933 | -18.56 | 5 |
| **time s (reported)** | 835 | 1221 | -31.61 | 5 |

### u1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 6.485 | 7.057 | -8.11 | 3 |
| **vol bridge mm3** | 8.637 | 8.958 | -3.58 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 1172.588 | 1177.879 | -0.45 | 3 |
| **vol internal solid infill mm3** | 29.404 | 33.574 | -12.42 | 3 |
| vol outer wall mm3 | 1229.573 | 1227.184 | 0.19 | 3 |
| vol skirt mm3 | 84.609 | 84.152 | 0.54 | 3 |
| vol sparse infill mm3 | 1094.287 | 1115.528 | -1.9 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| filament mm | 1525.463 | 1537.759 | -0.8 | 2 |
| **travel mm** | 6640.488 | 11698.161 | -43.23 | 25 |
| retractions | 5938 | 4994 | 18.9 | 25 |
| time s (simulated) | 2949 | 3018.31 | -2.3 | 5 |
| time s (reported) | 2987 | 3107 | -3.86 | 5 |

### u1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 340.679 | 344.202 | -1.02 | 3 |
| vol bridge mm3 | 648.86 | 662.753 | -2.1 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 5888.196 | 5893.009 | -0.08 | 3 |
| **vol internal solid infill mm3** | 4884.362 | 6023.372 | -18.91 | 3 |
| vol outer wall mm3 | 5440.31 | 5559.118 | -2.14 | 3 |
| **vol overhang wall mm3** | 118.826 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 28356.702 | 29407.99 | -3.57 | 3 |
| vol top surface mm3 | 466.381 | 471.457 | -1.08 | 3 |
| **filament mm** | 19199.578 | 20121.541 | -4.58 | 2 |
| **travel mm** | 32852.313 | 48686.328 | -32.52 | 25 |
| retractions | 2667 | 2516 | 6 | 25 |
| **time s (simulated)** | 4049.653 | 5340.436 | -24.17 | 5 |
| **time s (reported)** | 4069 | 5338 | -23.77 | 5 |

### n4max / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 60.9 | 60.936 | -0.06 | 3 |
| vol bridge mm3 | 85.422 | 84.059 | 1.62 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1157.542 | 1171.958 | -1.23 | 3 |
| vol internal solid infill mm3 | 246.963 | 251.936 | -1.97 | 3 |
| vol outer wall mm3 | 548.666 | 548.666 | 0 | 3 |
| vol skirt mm3 | 12.83 | 12.895 | -0.5 | 3 |
| **vol sparse infill mm3** | 1041.148 | 1074.907 | -3.14 | 3 |
| **vol top surface mm3** | 71.409 | 61.654 | 15.82 | 3 |
| filament mm | 1370.749 | 1388.265 | -1.26 | 2 |
| travel mm | 3856.037 | 4748.019 | -18.79 | 25 |
| retractions | 418 | 413 | 1.21 | 25 |
| time s (simulated) | 920.096 | 954.133 | -3.57 | 5 |
| **time s (reported)** | 934 | 992 | -5.85 | 5 |

### n4max / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 19.079 | 19.208 | -0.67 | 3 |
| **vol bridge mm3** | 236.957 | 246.204 | -3.76 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1299.789 | 1329.805 | -2.26 | 3 |
| **vol internal solid infill mm3** | 1069.275 | 1027.95 | 4.02 | 3 |
| vol outer wall mm3 | 666.201 | 663.51 | 0.41 | 3 |
| **vol overhang wall mm3** | 21.778 | 30.629 | -28.9 | 3 |
| **vol skirt mm3** | 17.797 | 21.326 | -16.55 | 3 |
| vol sparse infill mm3 | 356.551 | 362.068 | -1.52 | 3 |
| **vol top surface mm3** | 139.243 | 114.459 | 21.65 | 3 |
| filament mm | 1620.944 | 1616.158 | 0.3 | 2 |
| travel mm | 10388.659 | 11488.986 | -9.58 | 25 |
| retractions | 1196 | 964 | 24.07 | 25 |
| time s (simulated) | 1120.245 | 1121.675 | -0.13 | 5 |
| time s (reported) | 1191 | 1210 | -1.57 | 5 |

### n4max / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 19.079 | 19.208 | -0.67 | 3 |
| **vol bridge mm3** | 236.957 | 246.204 | -3.76 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1299.789 | 1329.805 | -2.26 | 3 |
| **vol internal solid infill mm3** | 1069.275 | 1027.95 | 4.02 | 3 |
| vol outer wall mm3 | 666.201 | 663.51 | 0.41 | 3 |
| **vol overhang wall mm3** | 21.778 | 30.629 | -28.9 | 3 |
| **vol skirt mm3** | 36.654 | 25.477 | 43.87 | 3 |
| vol sparse infill mm3 | 356.551 | 362.068 | -1.52 | 3 |
| **vol support mm3** | 1501.4 | 1692.301 | -11.28 | 3 |
| **vol support interface mm3** | 133.458 | 164.2 | -18.72 | 3 |
| **vol top surface mm3** | 139.243 | 114.459 | 21.65 | 3 |
| **filament mm** | 2308.479 | 2389.728 | -3.4 | 2 |
| **travel mm** | 16131.527 | 21648.594 | -25.48 | 25 |
| **retractions** | 2140 | 6364 | -66.37 | 25 |
| **time s (simulated)** | 1546.42 | 1942.036 | -20.37 | 5 |
| **time s (reported)** | 1649 | 2278 | -27.61 | 5 |

### n4max / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.564 | 4.946 | -7.72 | 3 |
| vol bridge mm3 | 6.654 | 6.754 | -1.49 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 2215.116 | 2229.159 | -0.63 | 3 |
| **vol internal solid infill mm3** | 19.568 | 21.724 | -9.93 | 3 |
| vol outer wall mm3 | 1166.791 | 1164.581 | 0.19 | 3 |
| vol skirt mm3 | 85.154 | 84.839 | 0.37 | 3 |
| **vol sparse infill mm3** | 494.34 | 593.108 | -16.65 | 3 |
| **vol top surface mm3** | 7.637 | 5.08 | 50.34 | 3 |
| **filament mm** | 1692.934 | 1738.819 | -2.64 | 2 |
| travel mm | 5940.512 | 7851.92 | -24.34 | 25 |
| retractions | 4899 | 5714 | -14.26 | 25 |
| time s (simulated) | 5318.58 | 5434.137 | -2.13 | 5 |
| time s (reported) | 5426 | 5590 | -2.93 | 5 |

### n4max / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 267.513 | 268.704 | -0.44 | 3 |
| vol bridge mm3 | 631.921 | 624.549 | 1.18 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 11682.943 | 11719.856 | -0.31 | 3 |
| **vol internal solid infill mm3** | 3311.58 | 4216.572 | -21.46 | 3 |
| **vol outer wall mm3** | 5083.232 | 5261.593 | -3.39 | 3 |
| **vol overhang wall mm3** | 178.37 | 0 | 100 | 3 |
| vol skirt mm3 | 21.559 | 21.832 | -1.25 | 3 |
| **vol sparse infill mm3** | 27779.806 | 28942.863 | -4.02 | 3 |
| **vol top surface mm3** | 468.911 | 446.32 | 5.06 | 3 |
| **filament mm** | 20578.875 | 21442.164 | -4.03 | 2 |
| **travel mm** | 31899.176 | 44828.676 | -28.84 | 25 |
| retractions | 2216 | 2269 | -2.34 | 25 |
| **time s (simulated)** | 6041.366 | 8147.898 | -25.85 | 5 |
| **time s (reported)** | 6551 | 9126 | -28.22 | 5 |
