# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)

Reference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: `npx vite-node tools/compare/parity.ts`.

**206 of 298 metrics within tolerance (69 %).**

| case | layers (ours/Orca) | filament length | time (simulated) | metrics in tolerance |
|---|---|---|---|---|
| a1 / cube | 100/100 | 0% | 25.25% | 10/13 |
| a1 / bridge | 90/90 | -0.24% | 16.75% | 11/14 |
| a1 / bridge + support | 90/90 | -14.39% | -14.31% | 10/16 |
| a1 / tower | 700/700 | -1.36% | 9.48% | 8/14 |
| a1 / vase | 450/450 | -1.9% | 0.8% | 12/14 |
| p1s / cube | 100/100 | -0.14% | 3.89% | 12/13 |
| p1s / bridge | 90/90 | -0.38% | 2.7% | 12/14 |
| p1s / bridge + support | 90/90 | -14.37% | -18.6% | 10/16 |
| p1s / tower | 700/700 | -1.4% | -14.5% | 8/14 |
| p1s / vase | 450/450 | -1.9% | 6.67% | 10/14 |
| u1 / cube | 100/100 | -0.2% | -3.77% | 12/14 |
| u1 / bridge | 90/90 | -0.65% | 3.79% | 12/15 |
| u1 / bridge + support | 90/90 | 0.45% | -17.27% | 10/17 |
| u1 / tower | 700/700 | -1.56% | -2.57% | 9/15 |
| u1 / vase | 450/450 | -1.86% | 1.43% | 12/15 |
| n4max / cube | 100/100 | 0.15% | -0.95% | 13/15 |
| n4max / bridge | 90/90 | 1.09% | 1.82% | 11/16 |
| n4max / bridge + support | 90/90 | -2.87% | -19.69% | 7/18 |
| n4max / tower | 700/700 | 65.34% | 6.59% | 7/15 |
| n4max / vase | 450/450 | -1.55% | 0.98% | 10/16 |

## Most frequent failures
- retractions: 14 cases
- vol overhang wall mm3: 12 cases
- time s (simulated): 10 cases
- vol internal solid infill mm3: 10 cases
- travel mm: 8 cases
- vol bridge mm3: 8 cases
- vol skirt mm3: 6 cases
- time s (reported): 6 cases
- vol support mm3: 4 cases
- vol support interface mm3: 4 cases
- filament mm: 4 cases
- vol bottom surface mm3: 4 cases
- vol sparse infill mm3: 1 cases
- vol outer wall mm3: 1 cases

## Detail
### a1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| vol bottom surface mm3 | 63.954 | 64.279 | -0.51 | 3 |
| vol bridge mm3 | 93.147 | 92.77 | 0.41 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 591.444 | 591.451 | 0 | 3 |
| vol internal solid infill mm3 | 331.146 | 336.992 | -1.73 | 3 |
| vol outer wall mm3 | 579.695 | 579.695 | 0 | 3 |
| vol sparse infill mm3 | 1129.846 | 1124.008 | 0.52 | 3 |
| vol top surface mm3 | 73.37 | 73.366 | 0 | 3 |
| filament mm | 1211.873 | 1211.856 | 0 | 2 |
| **travel mm** | 30617.75 | 46329.821 | -33.91 | 25 |
| **retractions** | 350 | 509 | -31.24 | 25 |
| **time s (simulated)** | 974.092 | 777.737 | 25.25 | 5 |

### a1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 22.321 | 22.672 | -1.55 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 678.132 | 675.061 | 0.45 | 3 |
| vol internal solid infill mm3 | 636.054 | 640.59 | -0.71 | 3 |
| vol outer wall mm3 | 703.185 | 700.341 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 600.767 | 597.169 | 0.6 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1296.945 | 1300.024 | -0.24 | 2 |
| travel mm | 36549.942 | 46167.317 | -20.83 | 25 |
| **retractions** | 843 | 1281 | -34.19 | 25 |
| **time s (simulated)** | 1041.781 | 892.341 | 16.75 | 5 |

### a1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 22.321 | 22.672 | -1.55 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 678.132 | 675.061 | 0.45 | 3 |
| vol internal solid infill mm3 | 636.054 | 640.59 | -0.71 | 3 |
| vol outer wall mm3 | 703.185 | 700.341 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 600.767 | 597.169 | 0.6 | 3 |
| **vol support mm3** | 773.874 | 1357.05 | -42.97 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| **filament mm** | 1638.809 | 1914.175 | -14.39 | 2 |
| travel mm | 46720.9 | 54499.945 | -14.27 | 25 |
| **retractions** | 1296 | 10413 | -87.55 | 25 |
| **time s (simulated)** | 1105.748 | 1290.377 | -14.31 | 5 |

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
| **vol skirt mm3** | 36.053 | 69.711 | -48.28 | 3 |
| vol sparse infill mm3 | 1083.79 | 1098.521 | -1.34 | 3 |
| vol top surface mm3 | 8.124 | 8.332 | -2.5 | 3 |
| filament mm | 1507.36 | 1528.191 | -1.36 | 2 |
| **travel mm** | 169776.467 | 269769.536 | -37.07 | 25 |
| retractions | 7381 | 6442 | 14.58 | 25 |
| **time s (simulated)** | 4175.332 | 3813.701 | 9.48 | 5 |

### a1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 273.267 | 275.818 | -0.92 | 3 |
| vol bridge mm3 | 649.391 | 663.169 | -2.08 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 5884.836 | 5884.836 | 0 | 3 |
| **vol internal solid infill mm3** | 4886.768 | 6030.278 | -18.96 | 3 |
| vol outer wall mm3 | 5437.247 | 5555.78 | -2.13 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| vol sparse infill mm3 | 29606.539 | 29362.287 | 0.83 | 3 |
| vol top surface mm3 | 473.036 | 473.472 | -0.09 | 3 |
| filament mm | 19699.116 | 20079.948 | -1.9 | 2 |
| travel mm | 144996.243 | 193106.083 | -24.91 | 25 |
| retractions | 2234 | 2609 | -14.37 | 25 |
| time s (simulated) | 6816.658 | 6762.432 | 0.8 | 5 |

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
| vol sparse infill mm3 | 1129.597 | 1124.008 | 0.5 | 3 |
| vol top surface mm3 | 73.37 | 73.366 | 0 | 3 |
| filament mm | 1219.328 | 1221.049 | -0.14 | 2 |
| travel mm | 7187.876 | 8327.067 | -13.68 | 25 |
| **retractions** | 350 | 506 | -30.83 | 25 |
| time s (simulated) | 578.494 | 556.859 | 3.89 | 5 |

### p1s / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 21.152 | 21.601 | -2.08 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 677.97 | 674.9 | 0.45 | 3 |
| vol internal solid infill mm3 | 631.882 | 640.59 | -1.36 | 3 |
| vol outer wall mm3 | 703.024 | 700.18 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 600.518 | 597.169 | 0.56 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1304.144 | 1309.102 | -0.38 | 2 |
| travel mm | 14208.781 | 15141.953 | -6.16 | 25 |
| **retractions** | 843 | 1279 | -34.09 | 25 |
| time s (simulated) | 696.033 | 677.728 | 2.7 | 5 |

### p1s / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 21.152 | 21.601 | -2.08 | 3 |
| vol bridge mm3 | 267.704 | 273.03 | -1.95 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 677.97 | 674.9 | 0.45 | 3 |
| vol internal solid infill mm3 | 631.882 | 640.59 | -1.36 | 3 |
| vol outer wall mm3 | 703.024 | 700.18 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| vol sparse infill mm3 | 600.518 | 597.169 | 0.56 | 3 |
| **vol support mm3** | 775.827 | 1357.05 | -42.83 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| **filament mm** | 1646.821 | 1923.254 | -14.37 | 2 |
| travel mm | 17995.627 | 23448.564 | -23.25 | 25 |
| **retractions** | 1298 | 10411 | -87.53 | 25 |
| **time s (simulated)** | 810.654 | 995.86 | -18.6 | 5 |

### p1s / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 5.2 | 5.514 | -5.7 | 3 |
| **vol bridge mm3** | 8.55 | 8.851 | -3.41 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 1172.155 | 1171.826 | 0.03 | 3 |
| **vol internal solid infill mm3** | 28.952 | 31.439 | -7.91 | 3 |
| vol outer wall mm3 | 1229.143 | 1228.857 | 0.02 | 3 |
| **vol skirt mm3** | 36.053 | 69.711 | -48.28 | 3 |
| vol sparse infill mm3 | 1082.983 | 1098.521 | -1.41 | 3 |
| vol top surface mm3 | 8.124 | 8.332 | -2.5 | 3 |
| filament mm | 1516.115 | 1537.69 | -1.4 | 2 |
| **travel mm** | 11410.487 | 16244.403 | -29.76 | 25 |
| retractions | 7387 | 6440 | 14.7 | 25 |
| **time s (simulated)** | 2124.545 | 2484.958 | -14.5 | 5 |

### p1s / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 271.309 | 273.843 | -0.93 | 3 |
| vol bridge mm3 | 649.391 | 663.169 | -2.08 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 5884.794 | 5884.795 | 0 | 3 |
| **vol internal solid infill mm3** | 4882.769 | 6030.278 | -19.03 | 3 |
| vol outer wall mm3 | 5437.205 | 5555.736 | -2.13 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| vol sparse infill mm3 | 29606.273 | 29362.287 | 0.83 | 3 |
| vol top surface mm3 | 473.036 | 473.472 | -0.09 | 3 |
| filament mm | 19706.152 | 20088.75 | -1.9 | 2 |
| **travel mm** | 37601.327 | 52792.971 | -28.78 | 25 |
| retractions | 2234 | 2554 | -12.53 | 25 |
| **time s (simulated)** | 5583.844 | 5234.752 | 6.67 | 5 |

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
| vol sparse infill mm3 | 1134.159 | 1128.665 | 0.49 | 3 |
| vol top surface mm3 | 73.37 | 73.366 | 0 | 3 |
| filament mm | 1213.703 | 1216.094 | -0.2 | 2 |
| travel mm | 3589.476 | 4645.89 | -22.74 | 25 |
| **retractions** | 353 | 501 | -29.54 | 25 |
| time s (simulated) | 508.296 | 528.185 | -3.77 | 5 |
| **time s (reported)** | 508 | 549 | -7.47 | 5 |

### u1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 26.962 | 27.533 | -2.08 | 3 |
| **vol bridge mm3** | 269.093 | 278.81 | -3.49 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.524 | 679.647 | -0.02 | 3 |
| vol internal solid infill mm3 | 636.421 | 645.416 | -1.39 | 3 |
| vol outer wall mm3 | 704.808 | 701.964 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 20.749 | -28.57 | 3 |
| vol sparse infill mm3 | 605.518 | 603.504 | 0.33 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1296.091 | 1304.599 | -0.65 | 2 |
| travel mm | 10556.527 | 11051.249 | -4.48 | 25 |
| **retractions** | 841 | 1220 | -31.07 | 25 |
| time s (simulated) | 625.557 | 602.742 | 3.79 | 5 |
| time s (reported) | 628 | 643 | -2.33 | 5 |

### u1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 26.962 | 27.533 | -2.08 | 3 |
| **vol bridge mm3** | 269.093 | 278.81 | -3.49 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.524 | 679.647 | -0.02 | 3 |
| vol internal solid infill mm3 | 636.421 | 645.416 | -1.39 | 3 |
| vol outer wall mm3 | 704.808 | 701.964 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 20.749 | -28.57 | 3 |
| vol sparse infill mm3 | 605.518 | 603.504 | 0.33 | 3 |
| **vol support mm3** | 1462.005 | 1394.977 | 4.8 | 3 |
| **vol support interface mm3** | 94.601 | 120.157 | -21.27 | 3 |
| vol top surface mm3 | 144.238 | 144.225 | 0.01 | 3 |
| filament mm | 1943.253 | 1934.518 | 0.45 | 2 |
| travel mm | 16664.493 | 19338.104 | -13.83 | 25 |
| **retractions** | 1598 | 10355 | -84.57 | 25 |
| **time s (simulated)** | 842.984 | 1018.933 | -17.27 | 5 |
| **time s (reported)** | 899 | 1221 | -26.37 | 5 |

### u1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 6.655 | 7.057 | -5.69 | 3 |
| **vol bridge mm3** | 8.637 | 8.958 | -3.58 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 1172.588 | 1177.879 | -0.45 | 3 |
| **vol internal solid infill mm3** | 29.459 | 33.574 | -12.26 | 3 |
| vol outer wall mm3 | 1229.573 | 1227.184 | 0.19 | 3 |
| **vol skirt mm3** | 49.731 | 84.152 | -40.9 | 3 |
| vol sparse infill mm3 | 1100.176 | 1115.528 | -1.38 | 3 |
| vol top surface mm3 | 8.124 | 8.332 | -2.5 | 3 |
| filament mm | 1513.761 | 1537.759 | -1.56 | 2 |
| **travel mm** | 7153.864 | 11698.161 | -38.85 | 25 |
| **retractions** | 6563 | 4994 | 31.42 | 25 |
| time s (simulated) | 2940.852 | 3018.31 | -2.57 | 5 |
| time s (reported) | 2979 | 3107 | -4.12 | 5 |

### u1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 341.057 | 344.202 | -0.91 | 3 |
| vol bridge mm3 | 648.86 | 662.753 | -2.1 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 5888.196 | 5893.009 | -0.08 | 3 |
| **vol internal solid infill mm3** | 4884.913 | 6023.372 | -18.9 | 3 |
| vol outer wall mm3 | 5440.31 | 5559.118 | -2.14 | 3 |
| **vol overhang wall mm3** | 118.826 | 0 | 100 | 3 |
| vol sparse infill mm3 | 29667.284 | 29407.99 | 0.88 | 3 |
| vol top surface mm3 | 471.858 | 471.457 | 0.09 | 3 |
| filament mm | 19747.118 | 20121.541 | -1.86 | 2 |
| **travel mm** | 34002.596 | 48686.328 | -30.16 | 25 |
| retractions | 2237 | 2516 | -11.09 | 25 |
| time s (simulated) | 5416.829 | 5340.436 | 1.43 | 5 |
| time s (reported) | 5457 | 5338 | 2.23 | 5 |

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
| travel mm | 3742.434 | 4748.019 | -21.18 | 25 |
| **retractions** | 252 | 413 | -38.98 | 25 |
| time s (simulated) | 945.072 | 954.133 | -0.95 | 5 |
| **time s (reported)** | 929 | 992 | -6.35 | 5 |

### n4max / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 19.156 | 19.208 | -0.27 | 3 |
| **vol bridge mm3** | 236.957 | 246.204 | -3.76 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1329.576 | 1329.805 | -0.02 | 3 |
| **vol internal solid infill mm3** | 1083.372 | 1027.95 | 5.39 | 3 |
| vol outer wall mm3 | 666.201 | 663.51 | 0.41 | 3 |
| **vol overhang wall mm3** | 21.778 | 30.629 | -28.9 | 3 |
| **vol skirt mm3** | 17.797 | 21.326 | -16.55 | 3 |
| vol sparse infill mm3 | 367.841 | 362.068 | 1.59 | 3 |
| vol top surface mm3 | 114.674 | 114.459 | 0.19 | 3 |
| filament mm | 1633.7 | 1616.158 | 1.09 | 2 |
| travel mm | 10178.498 | 11488.986 | -11.41 | 25 |
| retractions | 872 | 964 | -9.54 | 25 |
| time s (simulated) | 1142.087 | 1121.675 | 1.82 | 5 |
| **time s (reported)** | 1131 | 1210 | -6.53 | 5 |

### n4max / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| vol bottom surface mm3 | 19.156 | 19.208 | -0.27 | 3 |
| **vol bridge mm3** | 236.957 | 246.204 | -3.76 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 1329.576 | 1329.805 | -0.02 | 3 |
| **vol internal solid infill mm3** | 1083.372 | 1027.95 | 5.39 | 3 |
| vol outer wall mm3 | 666.201 | 663.51 | 0.41 | 3 |
| **vol overhang wall mm3** | 21.778 | 30.629 | -28.9 | 3 |
| **vol skirt mm3** | 36.654 | 25.477 | 43.87 | 3 |
| vol sparse infill mm3 | 367.841 | 362.068 | 1.59 | 3 |
| **vol support mm3** | 1501.4 | 1692.301 | -11.28 | 3 |
| **vol support interface mm3** | 133.458 | 164.2 | -18.72 | 3 |
| vol top surface mm3 | 114.674 | 114.459 | 0.19 | 3 |
| **filament mm** | 2321.235 | 2389.728 | -2.87 | 2 |
| **travel mm** | 15942.268 | 21648.594 | -26.36 | 25 |
| **retractions** | 1802 | 6364 | -71.68 | 25 |
| **time s (simulated)** | 1559.609 | 1942.036 | -19.69 | 5 |
| **time s (reported)** | 1570 | 2278 | -31.08 | 5 |

### n4max / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.734 | 4.946 | -4.27 | 3 |
| **vol bridge mm3** | 0 | 6.754 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 2218.302 | 2229.159 | -0.49 | 3 |
| **vol internal solid infill mm3** | 3443.349 | 21.724 | 15750.33 | 3 |
| vol outer wall mm3 | 1166.807 | 1164.581 | 0.19 | 3 |
| **vol skirt mm3** | 4.742 | 84.839 | -94.41 | 3 |
| **vol sparse infill mm3** | 0 | 593.108 | -100 | 3 |
| vol top surface mm3 | 4.964 | 5.08 | -2.29 | 3 |
| **filament mm** | 2874.947 | 1738.819 | 65.34 | 2 |
| travel mm | 6676.258 | 7851.92 | -14.97 | 25 |
| **retractions** | 2810 | 5714 | -50.82 | 25 |
| **time s (simulated)** | 5792.383 | 5434.137 | 6.59 | 5 |
| time s (reported) | 5861 | 5590 | 4.85 | 5 |

### n4max / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 267.731 | 268.704 | -0.36 | 3 |
| vol bridge mm3 | 626.105 | 624.549 | 0.25 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| vol inner wall mm3 | 11710.237 | 11719.856 | -0.08 | 3 |
| **vol internal solid infill mm3** | 3311.1 | 4216.572 | -21.47 | 3 |
| **vol outer wall mm3** | 5083.232 | 5261.593 | -3.39 | 3 |
| **vol overhang wall mm3** | 178.37 | 0 | 100 | 3 |
| vol skirt mm3 | 21.559 | 21.832 | -1.25 | 3 |
| vol sparse infill mm3 | 29057.708 | 28942.863 | 0.4 | 3 |
| vol top surface mm3 | 445.666 | 446.32 | -0.15 | 3 |
| filament mm | 21109.321 | 21442.164 | -1.55 | 2 |
| **travel mm** | 32918.731 | 44828.676 | -26.57 | 25 |
| **retractions** | 1396 | 2269 | -38.48 | 25 |
| time s (simulated) | 8228.002 | 8147.898 | 0.98 | 5 |
| **time s (reported)** | 7576 | 9126 | -16.98 | 5 |
