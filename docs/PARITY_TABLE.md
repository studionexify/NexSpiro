# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)

Reference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: `npx vite-node tools/compare/parity.ts`.

**162 of 298 metrics within tolerance (54 %).**

| case | layers (ours/Orca) | filament length | time (simulated) | metrics in tolerance |
|---|---|---|---|---|
| a1 / cube | 100/100 | -1.47% | 24.13% | 8/13 |
| a1 / bridge | 90/90 | -0.98% | 16.06% | 10/14 |
| a1 / bridge + support | 90/90 | -14.89% | -15.05% | 9/16 |
| a1 / tower | 700/700 | -1.64% | 9.32% | 7/14 |
| a1 / vase | 450/450 | -4.6% | -19.03% | 8/14 |
| p1s / cube | 100/100 | -1.59% | 1.59% | 10/13 |
| p1s / bridge | 90/90 | -1.1% | 1.21% | 11/14 |
| p1s / bridge + support | 90/90 | -14.87% | -19.98% | 9/16 |
| p1s / tower | 700/700 | -1.68% | -14.74% | 7/14 |
| p1s / vase | 450/450 | -4.61% | -19.46% | 8/14 |
| u1 / cube | 100/100 | -1.68% | -6.29% | 9/14 |
| u1 / bridge | 90/90 | -1.42% | 2.07% | 11/15 |
| u1 / bridge + support | 90/90 | -0.07% | -18.66% | 9/17 |
| u1 / tower | 700/700 | -1.74% | -2.7% | 9/15 |
| u1 / vase | 450/450 | -4.58% | -24.24% | 8/15 |
| n4max / cube | 100/100 | -7.07% | -2.74% | 6/15 |
| n4max / bridge | 90/90 | -1.99% | 1.99% | 8/16 |
| n4max / bridge + support | 90/90 | -4.95% | -19.81% | 4/18 |
| n4max / tower | 700/700 | 59.76% | 6.66% | 4/15 |
| n4max / vase | 450/450 | -5.84% | -23.08% | 7/16 |

## Most frequent failures
- vol top surface mm3: 16 cases
- time s (simulated): 14 cases
- retractions: 12 cases
- vol overhang wall mm3: 12 cases
- vol sparse infill mm3: 11 cases
- vol internal solid infill mm3: 11 cases
- filament mm: 9 cases
- vol bottom surface mm3: 8 cases
- vol bridge mm3: 8 cases
- travel mm: 7 cases
- time s (reported): 7 cases
- vol skirt mm3: 6 cases
- vol inner wall mm3: 5 cases
- vol support mm3: 4 cases
- vol support interface mm3: 4 cases
- vol outer wall mm3: 2 cases

## Detail
### a1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 63.978 | 64.279 | -0.47 | 3 |
| vol bridge mm3 | 93.147 | 92.77 | 0.41 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 591.444 | 591.451 | 0 | 3 |
| vol internal solid infill mm3 | 330.879 | 336.992 | -1.81 | 3 |
| vol outer wall mm3 | 579.695 | 579.695 | 0 | 3 |
| **vol sparse infill mm3** | 1089.838 | 1124.008 | -3.04 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| filament mm | 1194.072 | 1211.856 | -1.47 | 2 |
| **travel mm** | 30663.32 | 46329.821 | -33.82 | 25 |
| **retractions** | 343 | 509 | -32.61 | 25 |
| **time s (simulated)** | 965.368 | 777.737 | 24.13 | 5 |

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
| travel mm | 36426.611 | 46167.317 | -21.1 | 25 |
| **retractions** | 840 | 1281 | -34.43 | 25 |
| **time s (simulated)** | 1035.633 | 892.341 | 16.06 | 5 |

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
| travel mm | 46516.309 | 54499.945 | -14.65 | 25 |
| **retractions** | 1293 | 10413 | -87.58 | 25 |
| **time s (simulated)** | 1096.184 | 1290.377 | -15.05 | 5 |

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
| **vol skirt mm3** | 36.053 | 69.711 | -48.28 | 3 |
| vol sparse infill mm3 | 1074.547 | 1098.521 | -2.18 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| filament mm | 1503.096 | 1528.191 | -1.64 | 2 |
| **travel mm** | 170066.996 | 269769.536 | -36.96 | 25 |
| retractions | 7383 | 6442 | 14.61 | 25 |
| **time s (simulated)** | 4169.103 | 3813.701 | 9.32 | 5 |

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
| **travel mm** | 142333.217 | 193106.083 | -26.29 | 25 |
| retractions | 2172 | 2609 | -16.75 | 25 |
| **time s (simulated)** | 5475.621 | 6762.432 | -19.03 | 5 |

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
| travel mm | 7277.555 | 8327.067 | -12.6 | 25 |
| **retractions** | 346 | 506 | -31.62 | 25 |
| time s (simulated) | 565.696 | 556.859 | 1.59 | 5 |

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
| travel mm | 14065.728 | 15141.953 | -7.11 | 25 |
| **retractions** | 836 | 1279 | -34.64 | 25 |
| time s (simulated) | 685.954 | 677.728 | 1.21 | 5 |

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
| travel mm | 17822.697 | 23448.564 | -23.99 | 25 |
| **retractions** | 1291 | 10411 | -87.6 | 25 |
| **time s (simulated)** | 796.848 | 995.86 | -19.98 | 5 |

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
| **vol skirt mm3** | 36.053 | 69.711 | -48.28 | 3 |
| vol sparse infill mm3 | 1073.74 | 1098.521 | -2.26 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| filament mm | 1511.915 | 1537.69 | -1.68 | 2 |
| **travel mm** | 11488.393 | 16244.403 | -29.28 | 25 |
| retractions | 7386 | 6440 | 14.69 | 25 |
| **time s (simulated)** | 2118.731 | 2484.958 | -14.74 | 5 |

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
| **travel mm** | 36373.192 | 52792.971 | -31.1 | 25 |
| retractions | 2172 | 2554 | -14.96 | 25 |
| **time s (simulated)** | 4216.05 | 5234.752 | -19.46 | 5 |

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
| travel mm | 3667.18 | 4645.89 | -21.07 | 25 |
| **retractions** | 342 | 501 | -31.74 | 25 |
| **time s (simulated)** | 494.937 | 528.185 | -6.29 | 5 |
| **time s (reported)** | 496 | 549 | -9.65 | 5 |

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
| travel mm | 10422.606 | 11051.249 | -5.69 | 25 |
| **retractions** | 835 | 1220 | -31.56 | 25 |
| time s (simulated) | 615.239 | 602.742 | 2.07 | 5 |
| time s (reported) | 619 | 643 | -3.73 | 5 |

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
| travel mm | 16536.782 | 19338.104 | -14.49 | 25 |
| **retractions** | 1592 | 10355 | -84.63 | 25 |
| **time s (simulated)** | 828.779 | 1018.933 | -18.66 | 5 |
| **time s (reported)** | 889 | 1221 | -27.19 | 5 |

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
| **vol skirt mm3** | 49.731 | 84.152 | -40.9 | 3 |
| vol sparse infill mm3 | 1094.287 | 1115.528 | -1.9 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| filament mm | 1510.962 | 1537.759 | -1.74 | 2 |
| **travel mm** | 6622.413 | 11698.161 | -43.39 | 25 |
| retractions | 5932 | 4994 | 18.78 | 25 |
| time s (simulated) | 2936.699 | 3018.31 | -2.7 | 5 |
| time s (reported) | 2984 | 3107 | -3.96 | 5 |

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
| **travel mm** | 32802.446 | 48686.328 | -32.62 | 25 |
| retractions | 2179 | 2516 | -13.39 | 25 |
| **time s (simulated)** | 4046.164 | 5340.436 | -24.24 | 5 |
| **time s (reported)** | 4167 | 5338 | -21.94 | 5 |

### n4max / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 59.073 | 60.936 | -3.06 | 3 |
| vol bridge mm3 | 82.859 | 84.059 | -1.43 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1122.814 | 1171.958 | -4.19 | 3 |
| **vol internal solid infill mm3** | 299.44 | 251.936 | 18.86 | 3 |
| **vol outer wall mm3** | 532.204 | 548.666 | -3 | 3 |
| vol skirt mm3 | 12.83 | 12.895 | -0.5 | 3 |
| **vol sparse infill mm3** | 852.469 | 1074.907 | -20.69 | 3 |
| **vol top surface mm3** | 69.267 | 61.654 | 12.35 | 3 |
| **filament mm** | 1290.125 | 1388.265 | -7.07 | 2 |
| travel mm | 4239.267 | 4748.019 | -10.72 | 25 |
| **retractions** | 231 | 413 | -44.07 | 25 |
| time s (simulated) | 928 | 954.133 | -2.74 | 5 |
| **time s (reported)** | 941 | 992 | -5.14 | 5 |

### n4max / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 18.507 | 19.208 | -3.65 | 3 |
| **vol bridge mm3** | 229.847 | 246.204 | -6.64 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1260.797 | 1329.805 | -5.19 | 3 |
| **vol internal solid infill mm3** | 1144.058 | 1027.95 | 11.3 | 3 |
| vol outer wall mm3 | 646.214 | 663.51 | -2.61 | 3 |
| **vol overhang wall mm3** | 21.124 | 30.629 | -31.03 | 3 |
| **vol skirt mm3** | 17.797 | 21.326 | -16.55 | 3 |
| **vol sparse infill mm3** | 264.309 | 362.068 | -27 | 3 |
| **vol top surface mm3** | 135.064 | 114.459 | 18 | 3 |
| filament mm | 1583.961 | 1616.158 | -1.99 | 2 |
| travel mm | 10758.311 | 11488.986 | -6.36 | 25 |
| retractions | 814 | 964 | -15.56 | 25 |
| time s (simulated) | 1143.98 | 1121.675 | 1.99 | 5 |
| time s (reported) | 1220 | 1210 | 0.83 | 5 |

### n4max / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 18.507 | 19.208 | -3.65 | 3 |
| **vol bridge mm3** | 229.847 | 246.204 | -6.64 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1260.797 | 1329.805 | -5.19 | 3 |
| **vol internal solid infill mm3** | 1144.058 | 1027.95 | 11.3 | 3 |
| vol outer wall mm3 | 646.214 | 663.51 | -2.61 | 3 |
| **vol overhang wall mm3** | 21.124 | 30.629 | -31.03 | 3 |
| **vol skirt mm3** | 36.654 | 25.477 | 43.87 | 3 |
| **vol sparse infill mm3** | 264.309 | 362.068 | -27 | 3 |
| **vol support mm3** | 1501.4 | 1692.301 | -11.28 | 3 |
| **vol support interface mm3** | 133.458 | 164.2 | -18.72 | 3 |
| **vol top surface mm3** | 135.064 | 114.459 | 18 | 3 |
| **filament mm** | 2271.496 | 2389.728 | -4.95 | 2 |
| travel mm | 16513.367 | 21648.594 | -23.72 | 25 |
| **retractions** | 1744 | 6364 | -72.6 | 25 |
| **time s (simulated)** | 1557.309 | 1942.036 | -19.81 | 5 |
| **time s (reported)** | 1686 | 2278 | -25.99 | 5 |

### n4max / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.427 | 4.946 | -10.48 | 3 |
| **vol bridge mm3** | 0 | 6.754 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 2148.747 | 2229.159 | -3.61 | 3 |
| **vol internal solid infill mm3** | 3312.205 | 21.724 | 15146.65 | 3 |
| vol outer wall mm3 | 1132 | 1164.581 | -2.8 | 3 |
| **vol skirt mm3** | 4.742 | 84.839 | -94.41 | 3 |
| **vol sparse infill mm3** | 0 | 593.108 | -100 | 3 |
| **vol top surface mm3** | 7.408 | 5.08 | 45.83 | 3 |
| **filament mm** | 2777.923 | 1738.819 | 59.76 | 2 |
| travel mm | 6658.406 | 7851.92 | -15.2 | 25 |
| **retractions** | 2811 | 5714 | -50.81 | 25 |
| **time s (simulated)** | 5796.025 | 5434.137 | 6.66 | 5 |
| **time s (reported)** | 5889 | 5590 | 5.35 | 5 |

### n4max / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| **vol bottom surface mm3** | 259.487 | 268.704 | -3.43 | 3 |
| vol bridge mm3 | 612.964 | 624.549 | -1.86 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 11332.452 | 11719.856 | -3.31 | 3 |
| **vol internal solid infill mm3** | 5546.558 | 4216.572 | 31.54 | 3 |
| **vol outer wall mm3** | 4930.737 | 5261.593 | -6.29 | 3 |
| **vol overhang wall mm3** | 173.02 | 0 | 100 | 3 |
| vol skirt mm3 | 21.559 | 21.832 | -1.25 | 3 |
| **vol sparse infill mm3** | 25158.93 | 28942.863 | -13.07 | 3 |
| vol top surface mm3 | 454.843 | 446.32 | 1.91 | 3 |
| **filament mm** | 20190.028 | 21442.164 | -5.84 | 2 |
| travel mm | 50286.647 | 44828.676 | 12.18 | 25 |
| retractions | 2113 | 2269 | -6.88 | 25 |
| **time s (simulated)** | 6267.497 | 8147.898 | -23.08 | 5 |
| **time s (reported)** | 6439 | 9126 | -29.44 | 5 |
