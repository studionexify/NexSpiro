# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)

Reference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: `npx vite-node tools/compare/parity.ts`.

**242 of 294 metrics within tolerance (82 %).**

| case | layers (ours/Orca) | filament length | time (simulated) | metrics in tolerance |
|---|---|---|---|---|
| a1 / cube | 100/100 | 0.32% | 5.44% | 12/13 |
| a1 / bridge | 90/90 | -0.24% | 3.05% | 14/14 |
| a1 / bridge + support | 90/90 | -14.39% | -19.06% | 11/16 |
| a1 / tower | 700/700 | -0.44% | 6.77% | 10/14 |
| a1 / vase | 450/450 | -0.09% | 4.82% | 12/13 |
| p1s / cube | 100/100 | 0.25% | 3.2% | 13/13 |
| p1s / bridge | 90/90 | -0.24% | 3.02% | 14/14 |
| p1s / bridge + support | 90/90 | -14.28% | -18.45% | 11/16 |
| p1s / tower | 700/700 | -0.44% | -14.35% | 9/14 |
| p1s / vase | 450/450 | -0.1% | 2.85% | 12/13 |
| u1 / cube | 100/100 | 0.2% | -3.58% | 13/14 |
| u1 / bridge | 90/90 | -0.52% | 5.09% | 13/15 |
| u1 / bridge + support | 90/90 | 0.54% | -16.53% | 11/17 |
| u1 / tower | 700/700 | -0.57% | -2.09% | 10/15 |
| u1 / vase | 450/450 | -0.11% | -2.05% | 13/14 |
| n4max / cube | 100/100 | 0.15% | -2.01% | 15/15 |
| n4max / bridge | 90/90 | 1.17% | 1.71% | 14/16 |
| n4max / bridge + support | 90/90 | -3.04% | -19.51% | 8/18 |
| n4max / tower | 700/700 | -0.01% | -0.07% | 13/15 |
| n4max / vase | 450/450 | 0.79% | -1.41% | 14/15 |

## Most frequent failures
- vol internal solid infill mm3: 10 cases
- time s (simulated): 8 cases
- vol bridge mm3: 7 cases
- retractions: 5 cases
- vol support mm3: 4 cases
- vol support interface mm3: 4 cases
- vol bottom surface mm3: 4 cases
- filament mm: 3 cases
- travel mm: 3 cases
- time s (reported): 3 cases
- vol skirt mm3: 1 cases

## Detail
### a1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 63.954 | 64.279 | -0.51 | 3 |
| vol bridge mm3 | 93.147 | 92.77 | 0.41 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 591.444 | 591.451 | 0 | 3 |
| vol internal solid infill mm3 | 329.447 | 336.992 | -2.24 | 3 |
| vol outer wall mm3 | 579.695 | 579.695 | 0 | 3 |
| vol sparse infill mm3 | 1140.885 | 1124.008 | 1.5 | 3 |
| vol top surface mm3 | 73.37 | 73.366 | 0 | 3 |
| filament mm | 1215.757 | 1211.856 | 0.32 | 2 |
| travel mm | 42330.595 | 46329.821 | -8.63 | 25 |
| retractions | 461 | 509 | -9.43 | 25 |
| **time s (simulated)** | 820.011 | 777.737 | 5.44 | 5 |

### a1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 22.321 | 22.672 | -1.55 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 674.805 | 675.061 | -0.04 | 3 |
| vol internal solid infill mm3 | 636.054 | 640.59 | -0.71 | 3 |
| vol outer wall mm3 | 700.15 | 700.341 | -0.03 | 3 |
| vol overhang wall mm3 | 21.182 | 21.54 | -1.66 | 3 |
| vol sparse infill mm3 | 600.767 | 597.169 | 0.6 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1296.945 | 1300.024 | -0.24 | 2 |
| travel mm | 45509.019 | 46167.317 | -1.43 | 25 |
| retractions | 1097 | 1281 | -14.36 | 25 |
| time s (simulated) | 919.57 | 892.341 | 3.05 | 5 |

### a1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 22.321 | 22.672 | -1.55 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 674.805 | 675.061 | -0.04 | 3 |
| vol internal solid infill mm3 | 636.054 | 640.59 | -0.71 | 3 |
| vol outer wall mm3 | 700.15 | 700.341 | -0.03 | 3 |
| vol overhang wall mm3 | 21.182 | 21.54 | -1.66 | 3 |
| vol sparse infill mm3 | 600.767 | 597.169 | 0.6 | 3 |
| **vol support mm3** | 773.874 | 1357.05 | -42.97 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| **filament mm** | 1638.809 | 1914.175 | -14.39 | 2 |
| travel mm | 48851.151 | 54499.945 | -10.36 | 25 |
| **retractions** | 1561 | 10413 | -85.01 | 25 |
| **time s (simulated)** | 1044.383 | 1290.377 | -19.06 | 5 |

### a1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 5.489 | 5.811 | -5.55 | 3 |
| **vol bridge mm3** | 8.55 | 8.851 | -3.41 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 1172.197 | 1171.868 | 0.03 | 3 |
| **vol internal solid infill mm3** | 29.942 | 31.439 | -4.76 | 3 |
| vol outer wall mm3 | 1229.185 | 1228.899 | 0.02 | 3 |
| vol skirt mm3 | 70.04 | 69.711 | 0.47 | 3 |
| vol sparse infill mm3 | 1083.79 | 1098.521 | -1.34 | 3 |
| vol top surface mm3 | 8.124 | 8.332 | -2.5 | 3 |
| filament mm | 1521.49 | 1528.191 | -0.44 | 2 |
| travel mm | 257479.468 | 269769.536 | -4.56 | 25 |
| retractions | 7388 | 6442 | 14.68 | 25 |
| **time s (simulated)** | 4072.023 | 3813.701 | 6.77 | 5 |

### a1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 273.267 | 275.818 | -0.92 | 3 |
| vol bridge mm3 | 649.391 | 663.169 | -2.08 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 5884.836 | 5884.836 | 0 | 3 |
| **vol internal solid infill mm3** | 5701.538 | 6030.278 | -5.45 | 3 |
| vol outer wall mm3 | 5555.796 | 5555.78 | 0 | 3 |
| vol sparse infill mm3 | 29662.455 | 29362.287 | 1.02 | 3 |
| vol top surface mm3 | 473.036 | 473.472 | -0.09 | 3 |
| filament mm | 20061.106 | 20079.948 | -0.09 | 2 |
| travel mm | 204633.516 | 193106.083 | 5.97 | 25 |
| retractions | 2986 | 2609 | 14.45 | 25 |
| time s (simulated) | 7088.142 | 6762.432 | 4.82 | 5 |

### p1s / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 62.869 | 63.268 | -0.63 | 3 |
| vol bridge mm3 | 93.147 | 92.77 | 0.41 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 591.39 | 591.397 | 0 | 3 |
| vol internal solid infill mm3 | 327.288 | 336.992 | -2.88 | 3 |
| vol outer wall mm3 | 579.641 | 579.641 | 0 | 3 |
| vol sparse infill mm3 | 1141.094 | 1124.008 | 1.52 | 3 |
| vol top surface mm3 | 73.37 | 73.366 | 0 | 3 |
| filament mm | 1224.108 | 1221.049 | 0.25 | 2 |
| travel mm | 7229.075 | 8327.067 | -13.19 | 25 |
| retractions | 455 | 506 | -10.08 | 25 |
| time s (simulated) | 574.706 | 556.859 | 3.2 | 5 |

### p1s / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 21.152 | 21.601 | -2.08 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 674.644 | 674.9 | -0.04 | 3 |
| vol internal solid infill mm3 | 636.054 | 640.59 | -0.71 | 3 |
| vol outer wall mm3 | 699.989 | 700.18 | -0.03 | 3 |
| vol overhang wall mm3 | 21.182 | 21.54 | -1.66 | 3 |
| vol sparse infill mm3 | 600.767 | 597.169 | 0.6 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1305.982 | 1309.102 | -0.24 | 2 |
| travel mm | 14212.291 | 15141.953 | -6.14 | 25 |
| retractions | 1097 | 1279 | -14.23 | 25 |
| time s (simulated) | 698.23 | 677.728 | 3.02 | 5 |

### p1s / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 21.152 | 21.601 | -2.08 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 674.644 | 674.9 | -0.04 | 3 |
| vol internal solid infill mm3 | 636.054 | 640.59 | -0.71 | 3 |
| vol outer wall mm3 | 699.989 | 700.18 | -0.03 | 3 |
| vol overhang wall mm3 | 21.182 | 21.54 | -1.66 | 3 |
| vol sparse infill mm3 | 600.767 | 597.169 | 0.6 | 3 |
| **vol support mm3** | 775.827 | 1357.05 | -42.83 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| **filament mm** | 1648.659 | 1923.254 | -14.28 | 2 |
| travel mm | 18001.595 | 23448.564 | -23.23 | 25 |
| **retractions** | 1561 | 10411 | -85.01 | 25 |
| **time s (simulated)** | 812.159 | 995.86 | -18.45 | 5 |

### p1s / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 5.2 | 5.514 | -5.7 | 3 |
| **vol bridge mm3** | 8.55 | 8.851 | -3.41 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 1172.155 | 1171.826 | 0.03 | 3 |
| **vol internal solid infill mm3** | 29.942 | 31.439 | -4.76 | 3 |
| vol outer wall mm3 | 1229.143 | 1228.857 | 0.02 | 3 |
| vol skirt mm3 | 70.04 | 69.711 | 0.47 | 3 |
| vol sparse infill mm3 | 1083.79 | 1098.521 | -1.34 | 3 |
| vol top surface mm3 | 8.124 | 8.332 | -2.5 | 3 |
| filament mm | 1530.993 | 1537.69 | -0.44 | 2 |
| **travel mm** | 11417.802 | 16244.403 | -29.71 | 25 |
| retractions | 7388 | 6440 | 14.72 | 25 |
| **time s (simulated)** | 2128.297 | 2484.958 | -14.35 | 5 |

### p1s / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 271.309 | 273.843 | -0.93 | 3 |
| vol bridge mm3 | 649.391 | 663.169 | -2.08 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 5884.794 | 5884.795 | 0 | 3 |
| **vol internal solid infill mm3** | 5697.539 | 6030.278 | -5.52 | 3 |
| vol outer wall mm3 | 5555.754 | 5555.736 | 0 | 3 |
| vol sparse infill mm3 | 29662.189 | 29362.287 | 1.02 | 3 |
| vol top surface mm3 | 473.036 | 473.472 | -0.09 | 3 |
| filament mm | 20068.142 | 20088.75 | -0.1 | 2 |
| travel mm | 42125.681 | 52792.971 | -20.21 | 25 |
| retractions | 2986 | 2554 | 16.91 | 25 |
| time s (simulated) | 5383.985 | 5234.752 | 2.85 | 5 |

### u1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 79.157 | 79.577 | -0.53 | 3 |
| vol bridge mm3 | 93.364 | 93.415 | -0.05 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 592.836 | 594.198 | -0.23 | 3 |
| vol internal solid infill mm3 | 329.174 | 338.59 | -2.78 | 3 |
| vol outer wall mm3 | 581.158 | 581.158 | 0 | 3 |
| vol sparse infill mm3 | 1145.632 | 1128.665 | 1.5 | 3 |
| vol top surface mm3 | 73.37 | 73.366 | 0 | 3 |
| filament mm | 1218.473 | 1216.094 | 0.2 | 2 |
| travel mm | 3623.306 | 4645.89 | -22.01 | 25 |
| retractions | 464 | 501 | -7.39 | 25 |
| time s (simulated) | 509.286 | 528.185 | -3.58 | 5 |
| **time s (reported)** | 507 | 549 | -7.65 | 5 |

### u1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 26.962 | 27.533 | -2.08 | 3 |
| **vol bridge mm3** | 269.093 | 278.81 | -3.49 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 676.197 | 679.647 | -0.51 | 3 |
| vol internal solid infill mm3 | 640.376 | 645.416 | -0.78 | 3 |
| vol outer wall mm3 | 701.774 | 701.964 | -0.03 | 3 |
| vol overhang wall mm3 | 21.183 | 20.749 | 2.09 | 3 |
| vol sparse infill mm3 | 605.745 | 603.504 | 0.37 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1297.83 | 1304.599 | -0.52 | 2 |
| travel mm | 10558.119 | 11051.249 | -4.46 | 25 |
| retractions | 1089 | 1220 | -10.74 | 25 |
| **time s (simulated)** | 633.417 | 602.742 | 5.09 | 5 |
| time s (reported) | 630 | 643 | -2.02 | 5 |

### u1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 26.962 | 27.533 | -2.08 | 3 |
| **vol bridge mm3** | 269.093 | 278.81 | -3.49 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 676.197 | 679.647 | -0.51 | 3 |
| vol internal solid infill mm3 | 640.376 | 645.416 | -0.78 | 3 |
| vol outer wall mm3 | 701.774 | 701.964 | -0.03 | 3 |
| vol overhang wall mm3 | 21.183 | 20.749 | 2.09 | 3 |
| vol sparse infill mm3 | 605.745 | 603.504 | 0.37 | 3 |
| **vol support mm3** | 1462.005 | 1394.977 | 4.8 | 3 |
| **vol support interface mm3** | 94.601 | 120.157 | -21.27 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1944.992 | 1934.518 | 0.54 | 2 |
| travel mm | 16670.048 | 19338.104 | -13.8 | 25 |
| **retractions** | 1857 | 10355 | -82.07 | 25 |
| **time s (simulated)** | 850.543 | 1018.933 | -16.53 | 5 |
| **time s (reported)** | 856 | 1221 | -29.89 | 5 |

### u1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 6.655 | 7.057 | -5.69 | 3 |
| **vol bridge mm3** | 8.637 | 8.958 | -3.58 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 1172.588 | 1177.879 | -0.45 | 3 |
| **vol internal solid infill mm3** | 30.373 | 33.574 | -9.54 | 3 |
| vol outer wall mm3 | 1229.573 | 1227.184 | 0.19 | 3 |
| vol skirt mm3 | 84.609 | 84.152 | 0.54 | 3 |
| vol sparse infill mm3 | 1101.008 | 1115.528 | -1.3 | 3 |
| vol top surface mm3 | 8.124 | 8.332 | -2.5 | 3 |
| filament mm | 1528.987 | 1537.759 | -0.57 | 2 |
| **travel mm** | 7164.675 | 11698.161 | -38.75 | 25 |
| **retractions** | 6563 | 4994 | 31.42 | 25 |
| time s (simulated) | 2955.32 | 3018.31 | -2.09 | 5 |
| time s (reported) | 2980 | 3107 | -4.09 | 5 |

### u1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 341.057 | 344.202 | -0.91 | 3 |
| vol bridge mm3 | 648.86 | 662.753 | -2.1 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 5888.196 | 5893.009 | -0.08 | 3 |
| **vol internal solid infill mm3** | 5676.218 | 6023.372 | -5.76 | 3 |
| vol outer wall mm3 | 5559.135 | 5559.118 | 0 | 3 |
| vol sparse infill mm3 | 29721.312 | 29407.99 | 1.07 | 3 |
| vol top surface mm3 | 471.858 | 471.457 | 0.09 | 3 |
| filament mm | 20098.566 | 20121.541 | -0.11 | 2 |
| travel mm | 38661.292 | 48686.328 | -20.59 | 25 |
| retractions | 2989 | 2516 | 18.8 | 25 |
| time s (simulated) | 5230.7 | 5340.436 | -2.05 | 5 |
| time s (reported) | 5258 | 5338 | -1.5 | 5 |

### n4max / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 60.899 | 60.936 | -0.06 | 3 |
| vol bridge mm3 | 85.422 | 84.059 | 1.62 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1169.244 | 1171.958 | -0.23 | 3 |
| vol internal solid infill mm3 | 246.822 | 251.936 | -2.03 | 3 |
| vol outer wall mm3 | 548.666 | 548.666 | 0 | 3 |
| vol skirt mm3 | 12.83 | 12.895 | -0.5 | 3 |
| vol sparse infill mm3 | 1086.329 | 1074.907 | 1.06 | 3 |
| vol top surface mm3 | 61.736 | 61.654 | 0.13 | 3 |
| filament mm | 1390.318 | 1388.265 | 0.15 | 2 |
| travel mm | 3749.478 | 4748.019 | -21.03 | 25 |
| retractions | 420 | 413 | 1.69 | 25 |
| time s (simulated) | 934.927 | 954.133 | -2.01 | 5 |
| time s (reported) | 953 | 992 | -3.93 | 5 |

### n4max / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 19.156 | 19.208 | -0.27 | 3 |
| **vol bridge mm3** | 236.957 | 246.204 | -3.76 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1322.993 | 1329.805 | -0.51 | 3 |
| **vol internal solid infill mm3** | 1083.372 | 1027.95 | 5.39 | 3 |
| vol outer wall mm3 | 663.33 | 663.51 | -0.03 | 3 |
| vol overhang wall mm3 | 31.235 | 30.629 | 1.98 | 3 |
| vol skirt mm3 | 21.268 | 21.326 | -0.27 | 3 |
| vol sparse infill mm3 | 367.841 | 362.068 | 1.59 | 3 |
| vol top surface mm3 | 114.674 | 114.459 | 0.19 | 3 |
| filament mm | 1635.144 | 1616.158 | 1.17 | 2 |
| travel mm | 10550.162 | 11488.986 | -8.17 | 25 |
| retractions | 1170 | 964 | 21.37 | 25 |
| time s (simulated) | 1140.836 | 1121.675 | 1.71 | 5 |
| time s (reported) | 1205 | 1210 | -0.41 | 5 |

### n4max / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 19.156 | 19.208 | -0.27 | 3 |
| **vol bridge mm3** | 236.957 | 246.204 | -3.76 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1322.993 | 1329.805 | -0.51 | 3 |
| **vol internal solid infill mm3** | 1083.372 | 1027.95 | 5.39 | 3 |
| vol outer wall mm3 | 663.33 | 663.51 | -0.03 | 3 |
| vol overhang wall mm3 | 31.235 | 30.629 | 1.98 | 3 |
| **vol skirt mm3** | 26.795 | 25.477 | 5.17 | 3 |
| vol sparse infill mm3 | 367.841 | 362.068 | 1.59 | 3 |
| **vol support mm3** | 1501.4 | 1692.301 | -11.28 | 3 |
| **vol support interface mm3** | 133.458 | 164.2 | -18.72 | 3 |
| vol top surface mm3 | 114.674 | 114.459 | 0.19 | 3 |
| **filament mm** | 2317.137 | 2389.728 | -3.04 | 2 |
| **travel mm** | 15735.401 | 21648.594 | -27.31 | 25 |
| **retractions** | 2110 | 6364 | -66.84 | 25 |
| **time s (simulated)** | 1563.075 | 1942.036 | -19.51 | 5 |
| **time s (reported)** | 1661 | 2278 | -27.09 | 5 |

### n4max / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.734 | 4.946 | -4.27 | 3 |
| vol bridge mm3 | 6.654 | 6.754 | -1.49 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 2218.286 | 2229.159 | -0.49 | 3 |
| **vol internal solid infill mm3** | 19.732 | 21.724 | -9.17 | 3 |
| vol outer wall mm3 | 1166.791 | 1164.581 | 0.19 | 3 |
| vol skirt mm3 | 85.154 | 84.839 | 0.37 | 3 |
| vol sparse infill mm3 | 603.422 | 593.108 | 1.74 | 3 |
| vol top surface mm3 | 4.964 | 5.08 | -2.29 | 3 |
| filament mm | 1738.63 | 1738.819 | -0.01 | 2 |
| travel mm | 6002.243 | 7851.92 | -23.56 | 25 |
| retractions | 4903 | 5714 | -14.19 | 25 |
| time s (simulated) | 5430.258 | 5434.137 | -0.07 | 5 |
| time s (reported) | 5538 | 5590 | -0.93 | 5 |

### n4max / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 267.731 | 268.704 | -0.36 | 3 |
| vol bridge mm3 | 626.103 | 624.549 | 0.25 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 11710.237 | 11719.856 | -0.08 | 3 |
| **vol internal solid infill mm3** | 4399.034 | 4216.572 | 4.33 | 3 |
| vol outer wall mm3 | 5261.604 | 5261.593 | 0 | 3 |
| vol skirt mm3 | 21.559 | 21.832 | -1.25 | 3 |
| vol sparse infill mm3 | 29175.638 | 28942.863 | 0.8 | 3 |
| vol top surface mm3 | 445.666 | 446.32 | -0.15 | 3 |
| filament mm | 21610.661 | 21442.164 | 0.79 | 2 |
| travel mm | 37123.36 | 44828.676 | -17.19 | 25 |
| retractions | 2380 | 2269 | 4.89 | 25 |
| time s (simulated) | 8032.909 | 8147.898 | -1.41 | 5 |
| time s (reported) | 8816 | 9126 | -3.4 | 5 |
