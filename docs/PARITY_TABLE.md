# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)

Reference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: `npx vite-node tools/compare/parity.ts`.

**122 of 298 metrics within tolerance (41 %).**

| case | layers (ours/Orca) | filament length | time (simulated) | metrics in tolerance |
|---|---|---|---|---|
| a1 / cube | 100/100 | -3.57% | 26.85% | 4/13 |
| a1 / bridge | 90/90 | -2.33% | 18.4% | 6/14 |
| a1 / bridge + support | 90/90 | -15.81% | -13.77% | 6/16 |
| a1 / tower | 700/700 | -6.3% | 6.6% | 5/14 |
| a1 / vase | 450/450 | -5.86% | -18.55% | 8/14 |
| p1s / cube | 100/100 | -3.68% | 4.81% | 6/13 |
| p1s / bridge | 90/90 | -2.44% | 3.44% | 7/14 |
| p1s / bridge + support | 90/90 | -15.78% | -18.5% | 6/16 |
| p1s / tower | 700/700 | -6.28% | -17.84% | 5/14 |
| p1s / vase | 450/450 | -5.87% | -19.55% | 7/14 |
| u1 / cube | 100/100 | -3.53% | -4.36% | 6/14 |
| u1 / bridge | 90/90 | -2.78% | 4.55% | 7/15 |
| u1 / bridge + support | 90/90 | -0.99% | -17.16% | 7/17 |
| u1 / tower | 700/700 | -6.75% | -2.53% | 7/15 |
| u1 / vase | 450/450 | -5.83% | -24.27% | 7/15 |
| n4max / cube | 100/100 | -7.3% | -2.26% | 6/15 |
| n4max / bridge | 90/90 | -5.2% | 6.25% | 7/16 |
| n4max / bridge + support | 90/90 | -7.11% | -18.14% | 6/18 |
| n4max / tower | 700/700 | 51.54% | 10.41% | 3/15 |
| n4max / vase | 450/450 | -5.75% | -22.92% | 6/16 |

## Most frequent failures
- vol sparse infill mm3: 20 cases
- filament mm: 19 cases
- vol internal solid infill mm3: 18 cases
- vol bottom surface mm3: 17 cases
- vol top surface mm3: 16 cases
- time s (simulated): 14 cases
- retractions: 13 cases
- vol overhang wall mm3: 12 cases
- vol bridge mm3: 11 cases
- time s (reported): 8 cases
- travel mm: 7 cases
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
| **vol bottom surface mm3** | 60.829 | 64.279 | -5.37 | 3 |
| **vol bridge mm3** | 102.019 | 92.77 | 9.97 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 591.444 | 591.451 | 0 | 3 |
| **vol internal solid infill mm3** | 317.806 | 336.992 | -5.69 | 3 |
| vol outer wall mm3 | 579.695 | 579.695 | 0 | 3 |
| **vol sparse infill mm3** | 1035.789 | 1124.008 | -7.85 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| **filament mm** | 1168.546 | 1211.856 | -3.57 | 2 |
| **travel mm** | 30746.325 | 46329.821 | -33.64 | 25 |
| **retractions** | 344 | 509 | -32.42 | 25 |
| **time s (simulated)** | 986.548 | 777.737 | 26.85 | 5 |

### a1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 19.2 | 22.672 | -15.32 | 3 |
| vol bridge mm3 | 280.093 | 273.03 | 2.59 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 678.128 | 675.061 | 0.45 | 3 |
| **vol internal solid infill mm3** | 598.339 | 640.59 | -6.6 | 3 |
| vol outer wall mm3 | 703.182 | 700.341 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.828 | 21.54 | -31.16 | 3 |
| **vol sparse infill mm3** | 570.287 | 597.169 | -4.5 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1269.742 | 1300.024 | -2.33 | 2 |
| travel mm | 37281.283 | 46167.317 | -19.25 | 25 |
| **retractions** | 787 | 1281 | -38.56 | 25 |
| **time s (simulated)** | 1056.545 | 892.341 | 18.4 | 5 |

### a1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 19.2 | 22.672 | -15.32 | 3 |
| vol bridge mm3 | 280.093 | 273.03 | 2.59 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 678.128 | 675.061 | 0.45 | 3 |
| **vol internal solid infill mm3** | 598.339 | 640.59 | -6.6 | 3 |
| vol outer wall mm3 | 703.182 | 700.341 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.828 | 21.54 | -31.16 | 3 |
| **vol sparse infill mm3** | 570.287 | 597.169 | -4.5 | 3 |
| **vol support mm3** | 773.874 | 1357.05 | -42.97 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1611.607 | 1914.175 | -15.81 | 2 |
| travel mm | 46763.069 | 54499.945 | -14.2 | 25 |
| **retractions** | 1240 | 10413 | -88.09 | 25 |
| **time s (simulated)** | 1112.653 | 1290.377 | -13.77 | 5 |

### a1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.839 | 5.811 | -16.74 | 3 |
| **vol bridge mm3** | 8.558 | 8.851 | -3.32 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 1172.197 | 1171.868 | 0.03 | 3 |
| **vol internal solid infill mm3** | 27.808 | 31.439 | -11.55 | 3 |
| vol outer wall mm3 | 1229.185 | 1228.899 | 0.02 | 3 |
| **vol skirt mm3** | 36.053 | 69.711 | -48.28 | 3 |
| **vol sparse infill mm3** | 905.867 | 1098.521 | -17.54 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| **filament mm** | 1431.978 | 1528.191 | -6.3 | 2 |
| **travel mm** | 170569.708 | 269769.536 | -36.77 | 25 |
| retractions | 7642 | 6442 | 18.63 | 25 |
| **time s (simulated)** | 4065.503 | 3813.701 | 6.6 | 5 |

### a1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 269.229 | 275.818 | -2.39 | 3 |
| **vol bridge mm3** | 722.404 | 663.169 | 8.93 | 3 |
| vol custom mm3 | 52.296 | 52.296 | 0 | 3 |
| vol inner wall mm3 | 5884.836 | 5884.836 | 0 | 3 |
| **vol internal solid infill mm3** | 4867.083 | 6030.278 | -19.29 | 3 |
| vol outer wall mm3 | 5437.247 | 5555.78 | -2.13 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 27646.599 | 29362.287 | -5.84 | 3 |
| vol top surface mm3 | 467.459 | 473.472 | -1.27 | 3 |
| **filament mm** | 18902.441 | 20079.948 | -5.86 | 2 |
| travel mm | 148964.764 | 193106.083 | -22.86 | 25 |
| retractions | 2178 | 2609 | -16.52 | 25 |
| **time s (simulated)** | 5508.006 | 6762.432 | -18.55 | 5 |

### p1s / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 59.803 | 63.268 | -5.48 | 3 |
| **vol bridge mm3** | 102.019 | 92.77 | 9.97 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 591.39 | 591.397 | 0 | 3 |
| **vol internal solid infill mm3** | 314.076 | 336.992 | -6.8 | 3 |
| vol outer wall mm3 | 579.641 | 579.641 | 0 | 3 |
| **vol sparse infill mm3** | 1035.568 | 1124.008 | -7.87 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| **filament mm** | 1176.09 | 1221.049 | -3.68 | 2 |
| travel mm | 8210.613 | 8327.067 | -1.4 | 25 |
| **retractions** | 348 | 506 | -31.23 | 25 |
| time s (simulated) | 583.634 | 556.859 | 4.81 | 5 |

### p1s / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 18.155 | 21.601 | -15.95 | 3 |
| vol bridge mm3 | 280.093 | 273.03 | 2.59 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 677.97 | 674.9 | 0.45 | 3 |
| **vol internal solid infill mm3** | 594.47 | 640.59 | -7.2 | 3 |
| vol outer wall mm3 | 703.024 | 700.18 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| **vol sparse infill mm3** | 570.066 | 597.169 | -4.54 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1277.132 | 1309.102 | -2.44 | 2 |
| travel mm | 14778.924 | 15141.953 | -2.4 | 25 |
| **retractions** | 761 | 1279 | -40.5 | 25 |
| time s (simulated) | 701.054 | 677.728 | 3.44 | 5 |

### p1s / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 18.155 | 21.601 | -15.95 | 3 |
| vol bridge mm3 | 280.093 | 273.03 | 2.59 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 677.97 | 674.9 | 0.45 | 3 |
| **vol internal solid infill mm3** | 594.47 | 640.59 | -7.2 | 3 |
| vol outer wall mm3 | 703.024 | 700.18 | 0.41 | 3 |
| **vol overhang wall mm3** | 14.821 | 21.54 | -31.19 | 3 |
| **vol sparse infill mm3** | 570.066 | 597.169 | -4.54 | 3 |
| **vol support mm3** | 775.827 | 1357.05 | -42.83 | 3 |
| **vol support interface mm3** | 48.407 | 120.157 | -59.71 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1619.808 | 1923.254 | -15.78 | 2 |
| travel mm | 18772.1 | 23448.564 | -19.94 | 25 |
| **retractions** | 1216 | 10411 | -88.32 | 25 |
| **time s (simulated)** | 811.666 | 995.86 | -18.5 | 5 |

### p1s / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.621 | 5.514 | -16.2 | 3 |
| **vol bridge mm3** | 8.558 | 8.851 | -3.32 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 1172.155 | 1171.826 | 0.03 | 3 |
| **vol internal solid infill mm3** | 26.816 | 31.439 | -14.71 | 3 |
| vol outer wall mm3 | 1229.143 | 1228.857 | 0.02 | 3 |
| **vol skirt mm3** | 36.053 | 69.711 | -48.28 | 3 |
| **vol sparse infill mm3** | 905.821 | 1098.521 | -17.54 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| **filament mm** | 1441.079 | 1537.69 | -6.28 | 2 |
| **travel mm** | 12112.49 | 16244.403 | -25.44 | 25 |
| retractions | 7646 | 6440 | 18.73 | 25 |
| **time s (simulated)** | 2041.757 | 2484.958 | -17.84 | 5 |

### p1s / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 267.113 | 273.843 | -2.46 | 3 |
| **vol bridge mm3** | 722.404 | 663.169 | 8.93 | 3 |
| vol custom mm3 | 75.526 | 75.526 | 0 | 3 |
| vol inner wall mm3 | 5884.794 | 5884.795 | 0 | 3 |
| **vol internal solid infill mm3** | 4862.95 | 6030.278 | -19.36 | 3 |
| vol outer wall mm3 | 5437.205 | 5555.736 | -2.13 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 27646.38 | 29362.287 | -5.84 | 3 |
| vol top surface mm3 | 467.459 | 473.472 | -1.27 | 3 |
| **filament mm** | 18909.375 | 20088.75 | -5.87 | 2 |
| **travel mm** | 38037.59 | 52792.971 | -27.95 | 25 |
| retractions | 2183 | 2554 | -14.53 | 25 |
| **time s (simulated)** | 4211.155 | 5234.752 | -19.55 | 5 |

### u1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 75.313 | 79.577 | -5.36 | 3 |
| **vol bridge mm3** | 102.263 | 93.415 | 9.47 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 592.836 | 594.198 | -0.23 | 3 |
| **vol internal solid infill mm3** | 315.881 | 338.59 | -6.71 | 3 |
| vol outer wall mm3 | 581.158 | 581.158 | 0 | 3 |
| **vol sparse infill mm3** | 1047.384 | 1128.665 | -7.2 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| **filament mm** | 1173.134 | 1216.094 | -3.53 | 2 |
| travel mm | 4211.174 | 4645.89 | -9.36 | 25 |
| **retractions** | 341 | 501 | -31.94 | 25 |
| time s (simulated) | 505.133 | 528.185 | -4.36 | 5 |
| **time s (reported)** | 516 | 549 | -6.01 | 5 |

### u1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 23.253 | 27.533 | -15.55 | 3 |
| vol bridge mm3 | 281.598 | 278.81 | 1 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.521 | 679.647 | -0.02 | 3 |
| **vol internal solid infill mm3** | 598.874 | 645.416 | -7.21 | 3 |
| vol outer wall mm3 | 704.805 | 701.964 | 0.4 | 3 |
| **vol overhang wall mm3** | 14.828 | 20.749 | -28.54 | 3 |
| **vol sparse infill mm3** | 573.885 | 603.504 | -4.91 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1268.284 | 1304.599 | -2.78 | 2 |
| travel mm | 11321.119 | 11051.249 | 2.44 | 25 |
| **retractions** | 786 | 1220 | -35.57 | 25 |
| time s (simulated) | 630.161 | 602.742 | 4.55 | 5 |
| **time s (reported)** | 677 | 643 | 5.29 | 5 |

### u1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 23.253 | 27.533 | -15.55 | 3 |
| vol bridge mm3 | 281.598 | 278.81 | 1 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.521 | 679.647 | -0.02 | 3 |
| **vol internal solid infill mm3** | 598.874 | 645.416 | -7.21 | 3 |
| vol outer wall mm3 | 704.805 | 701.964 | 0.4 | 3 |
| **vol overhang wall mm3** | 14.828 | 20.749 | -28.54 | 3 |
| **vol sparse infill mm3** | 573.885 | 603.504 | -4.91 | 3 |
| **vol support mm3** | 1462.005 | 1394.977 | 4.8 | 3 |
| **vol support interface mm3** | 94.601 | 120.157 | -21.27 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| filament mm | 1915.446 | 1934.518 | -0.99 | 2 |
| travel mm | 17336.199 | 19338.104 | -10.35 | 25 |
| **retractions** | 1542 | 10355 | -85.11 | 25 |
| **time s (simulated)** | 844.131 | 1018.933 | -17.16 | 5 |
| **time s (reported)** | 947 | 1221 | -22.44 | 5 |

### u1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 5.85 | 7.057 | -17.1 | 3 |
| vol bridge mm3 | 8.812 | 8.958 | -1.62 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 1172.588 | 1177.879 | -0.45 | 3 |
| **vol internal solid infill mm3** | 27.302 | 33.574 | -18.68 | 3 |
| vol outer wall mm3 | 1229.573 | 1227.184 | 0.19 | 3 |
| **vol skirt mm3** | 49.731 | 84.152 | -40.9 | 3 |
| **vol sparse infill mm3** | 911.451 | 1115.528 | -18.29 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| **filament mm** | 1433.884 | 1537.759 | -6.75 | 2 |
| **travel mm** | 7754.864 | 11698.161 | -33.71 | 25 |
| **retractions** | 7638 | 4994 | 52.94 | 25 |
| time s (simulated) | 2942.019 | 3018.31 | -2.53 | 5 |
| time s (reported) | 2968 | 3107 | -4.47 | 5 |

### u1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 336.082 | 344.202 | -2.36 | 3 |
| **vol bridge mm3** | 721.806 | 662.753 | 8.91 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 5888.196 | 5893.009 | -0.08 | 3 |
| **vol internal solid infill mm3** | 4865.288 | 6023.372 | -19.23 | 3 |
| vol outer wall mm3 | 5440.31 | 5559.118 | -2.14 | 3 |
| **vol overhang wall mm3** | 118.826 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 27701.607 | 29407.99 | -5.8 | 3 |
| vol top surface mm3 | 466.381 | 471.457 | -1.08 | 3 |
| **filament mm** | 18947.706 | 20121.541 | -5.83 | 2 |
| **travel mm** | 35093.625 | 48686.328 | -27.92 | 25 |
| retractions | 2185 | 2516 | -13.16 | 25 |
| **time s (simulated)** | 4044.57 | 5340.436 | -24.27 | 5 |
| **time s (reported)** | 4182 | 5338 | -21.66 | 5 |

### n4max / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 56.606 | 60.936 | -7.11 | 3 |
| **vol bridge mm3** | 91.177 | 84.059 | 8.47 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1122.814 | 1171.958 | -4.19 | 3 |
| **vol internal solid infill mm3** | 286.033 | 251.936 | 13.53 | 3 |
| **vol outer wall mm3** | 532.204 | 548.666 | -3 | 3 |
| vol skirt mm3 | 12.83 | 12.895 | -0.5 | 3 |
| **vol sparse infill mm3** | 852.469 | 1074.907 | -20.69 | 3 |
| **vol top surface mm3** | 69.267 | 61.654 | 12.35 | 3 |
| **filament mm** | 1286.984 | 1388.265 | -7.3 | 2 |
| travel mm | 4453.023 | 4748.019 | -6.21 | 25 |
| **retractions** | 231 | 413 | -44.07 | 25 |
| time s (simulated) | 932.552 | 954.133 | -2.26 | 5 |
| time s (reported) | 962 | 992 | -3.02 | 5 |

### n4max / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 16.247 | 19.208 | -15.42 | 3 |
| vol bridge mm3 | 240.338 | 246.204 | -2.38 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1260.789 | 1329.805 | -5.19 | 3 |
| vol internal solid infill mm3 | 1011.316 | 1027.95 | -1.62 | 3 |
| vol outer wall mm3 | 646.211 | 663.51 | -2.61 | 3 |
| **vol overhang wall mm3** | 21.133 | 30.629 | -31 | 3 |
| **vol skirt mm3** | 17.797 | 21.326 | -16.55 | 3 |
| **vol sparse infill mm3** | 264.309 | 362.068 | -27 | 3 |
| **vol top surface mm3** | 135.064 | 114.459 | 18 | 3 |
| **filament mm** | 1532.195 | 1616.158 | -5.2 | 2 |
| travel mm | 13208.718 | 11488.986 | 14.97 | 25 |
| retractions | 846 | 964 | -12.24 | 25 |
| **time s (simulated)** | 1191.808 | 1121.675 | 6.25 | 5 |
| **time s (reported)** | 1442 | 1210 | 19.17 | 5 |

### n4max / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 16.247 | 19.208 | -15.42 | 3 |
| vol bridge mm3 | 240.338 | 246.204 | -2.38 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1260.789 | 1329.805 | -5.19 | 3 |
| vol internal solid infill mm3 | 1011.316 | 1027.95 | -1.62 | 3 |
| vol outer wall mm3 | 646.211 | 663.51 | -2.61 | 3 |
| **vol overhang wall mm3** | 21.133 | 30.629 | -31 | 3 |
| **vol skirt mm3** | 36.654 | 25.477 | 43.87 | 3 |
| **vol sparse infill mm3** | 264.309 | 362.068 | -27 | 3 |
| **vol support mm3** | 1501.4 | 1692.301 | -11.28 | 3 |
| **vol support interface mm3** | 133.458 | 164.2 | -18.72 | 3 |
| **vol top surface mm3** | 135.064 | 114.459 | 18 | 3 |
| **filament mm** | 2219.73 | 2389.728 | -7.11 | 2 |
| travel mm | 18700.4 | 21648.594 | -13.62 | 25 |
| **retractions** | 1775 | 6364 | -72.11 | 25 |
| **time s (simulated)** | 1589.767 | 1942.036 | -18.14 | 5 |
| **time s (reported)** | 1866 | 2278 | -18.09 | 5 |

### n4max / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.135 | 4.946 | -16.39 | 3 |
| **vol bridge mm3** | 0 | 6.754 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 2148.747 | 2229.159 | -3.61 | 3 |
| **vol internal solid infill mm3** | 2968.621 | 21.724 | 13565.08 | 3 |
| vol outer wall mm3 | 1132 | 1164.581 | -2.8 | 3 |
| **vol skirt mm3** | 4.742 | 84.839 | -94.41 | 3 |
| **vol sparse infill mm3** | 0 | 593.108 | -100 | 3 |
| **vol top surface mm3** | 7.408 | 5.08 | 45.83 | 3 |
| **filament mm** | 2634.956 | 1738.819 | 51.54 | 2 |
| **travel mm** | 11939.389 | 7851.92 | 52.06 | 25 |
| **retractions** | 4208 | 5714 | -26.36 | 25 |
| **time s (simulated)** | 5999.772 | 5434.137 | 10.41 | 5 |
| **time s (reported)** | 6599 | 5590 | 18.05 | 5 |

### n4max / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| **vol bottom surface mm3** | 256.58 | 268.704 | -4.51 | 3 |
| **vol bridge mm3** | 682.03 | 624.549 | 9.2 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 11332.452 | 11719.856 | -3.31 | 3 |
| **vol internal solid infill mm3** | 5527.198 | 4216.572 | 31.08 | 3 |
| **vol outer wall mm3** | 4930.737 | 5261.593 | -6.29 | 3 |
| **vol overhang wall mm3** | 173.02 | 0 | 100 | 3 |
| vol skirt mm3 | 21.559 | 21.832 | -1.25 | 3 |
| **vol sparse infill mm3** | 25158.93 | 28942.863 | -13.07 | 3 |
| vol top surface mm3 | 454.843 | 446.32 | 1.91 | 3 |
| **filament mm** | 20209.485 | 21442.164 | -5.75 | 2 |
| travel mm | 50503.905 | 44828.676 | 12.66 | 25 |
| retractions | 2123 | 2269 | -6.43 | 25 |
| **time s (simulated)** | 6280.533 | 8147.898 | -22.92 | 5 |
| **time s (reported)** | 6479 | 9126 | -29.01 | 5 |
