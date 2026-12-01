# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)

Reference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: `npx vite-node tools/compare/parity.ts`.

**66 of 292 metrics within tolerance (23 %).**

| case | layers (ours/Orca) | filament length | time | metrics in tolerance |
|---|---|---|---|---|
| a1 / cube | 99/100 | 7.66% | 9.04% | 0/12 |
| a1 / bridge | 89/90 | 7.64% | -8.31% | 1/14 |
| a1 / bridge + support | 89/90 | -5.62% | 12.4% | 1/16 |
| a1 / tower | 699/700 | 11.37% | -34.32% | 1/13 |
| a1 / vase | 449/450 | 1.78% | 39.89% | 3/13 |
| p1s / cube | 99/100 | 7.51% | 36.07% | 1/12 |
| p1s / bridge | 89/90 | 7.49% | -2.13% | 2/14 |
| p1s / bridge + support | 89/90 | -5.66% | -11.29% | 1/16 |
| p1s / tower | 699/700 | 11.26% | -56.67% | 2/13 |
| p1s / vase | 449/450 | 1.77% | 14.17% | 2/13 |
| u1 / cube | 100/100 | -4.3% | 38.07% | 5/14 |
| u1 / bridge | 90/90 | -4.08% | 19.28% | 6/15 |
| u1 / bridge + support | 90/90 | -3.47% | -23.59% | 7/17 |
| u1 / tower | 700/700 | -6.13% | -39.33% | 5/15 |
| u1 / vase | 450/450 | -6.13% | 10.17% | 7/15 |
| n4max / cube | 99/100 | -6.5% | -36.29% | 3/15 |
| n4max / bridge | 89/90 | -12.9% | -18.84% | 5/16 |
| n4max / bridge + support | 89/90 | -19.56% | -43.94% | 5/18 |
| n4max / tower | 699/700 | -3.55% | -35.97% | 4/15 |
| n4max / vase | 449/450 | -3.55% | 35.16% | 5/16 |

## Most frequent failures
- vol internal solid infill mm3: 19 cases
- time s (naive): 19 cases
- vol top surface mm3: 18 cases
- filament mm: 18 cases
- vol bottom surface mm3: 17 cases
- vol sparse infill mm3: 16 cases
- layers: 15 cases
- vol inner wall mm3: 15 cases
- vol bridge mm3: 14 cases
- retractions: 13 cases
- vol overhang wall mm3: 12 cases
- vol custom mm3: 10 cases
- vol outer wall mm3: 10 cases
- time s (reported): 10 cases
- vol skirt mm3: 8 cases
- travel mm: 5 cases
- vol support interface mm3: 4 cases
- vol support mm3: 3 cases

## Detail
### a1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 99 | 100 | -1 | 0 |
| **vol bottom surface mm3** | 82.559 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 2914.856 | -98.21 | 3 |
| **vol inner wall mm3** | 1150.655 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 347.648 | 0 | 100 | 3 |
| **vol outer wall mm3** | 576.74 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 858.236 | 0 | 100 | 3 |
| **vol top surface mm3** | 70.064 | 0 | 100 | 3 |
| **filament mm** | 1304.711 | 1211.856 | 7.66 | 2 |
| **travel mm** | 31393.268 | 46329.821 | -32.24 | 25 |
| **retractions** | 308 | 509 | -39.49 | 25 |
| **time s (naive)** | 718.404 | 658.847 | 9.04 | 5 |

### a1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 89 | 90 | -1.11 | 0 |
| **vol bottom surface mm3** | 20.409 | 0 | 100 | 3 |
| **vol bridge mm3** | 126.818 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 3126.923 | -98.33 | 3 |
| **vol inner wall mm3** | 1285.99 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 646.804 | 0 | 100 | 3 |
| **vol outer wall mm3** | 699.113 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 22.127 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 376.392 | 0 | 100 | 3 |
| **vol top surface mm3** | 135.875 | 0 | 100 | 3 |
| **filament mm** | 1399.347 | 1300.024 | 7.64 | 2 |
| travel mm | 37519.979 | 46167.317 | -18.73 | 25 |
| **retractions** | 808 | 1281 | -36.92 | 25 |
| **time s (naive)** | 630.644 | 687.832 | -8.31 | 5 |

### a1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 89 | 90 | -1.11 | 0 |
| **vol bottom surface mm3** | 20.409 | 0 | 100 | 3 |
| **vol bridge mm3** | 126.818 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 4604.131 | -98.86 | 3 |
| **vol inner wall mm3** | 1285.99 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 646.804 | 0 | 100 | 3 |
| **vol outer wall mm3** | 699.113 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 22.127 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 376.392 | 0 | 100 | 3 |
| **vol support mm3** | 970.288 | 0 | 100 | 3 |
| **vol support interface mm3** | 9.256 | 0 | 100 | 3 |
| **vol top surface mm3** | 135.875 | 0 | 100 | 3 |
| **filament mm** | 1806.594 | 1914.175 | -5.62 | 2 |
| travel mm | 44578.908 | 54499.945 | -18.2 | 25 |
| **retractions** | 7345 | 10413 | -29.46 | 25 |
| **time s (naive)** | 813.63 | 723.853 | 12.4 | 5 |

### a1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 699 | 700 | -0.14 | 0 |
| **vol bottom surface mm3** | 5.07 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 3675.729 | -98.58 | 3 |
| **vol inner wall mm3** | 2197.741 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 25.004 | 0 | 100 | 3 |
| **vol outer wall mm3** | 1227.322 | 0 | 100 | 3 |
| **vol skirt mm3** | 56.249 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 522.529 | 0 | 100 | 3 |
| **vol top surface mm3** | 7.33 | 0 | 100 | 3 |
| **filament mm** | 1701.896 | 1528.191 | 11.37 | 2 |
| **travel mm** | 168937.924 | 269769.536 | -37.38 | 25 |
| retractions | 7057 | 6442 | 9.55 | 25 |
| **time s (naive)** | 2354.494 | 3584.787 | -34.32 | 5 |

### a1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 449 | 450 | -0.22 | 0 |
| **vol bottom surface mm3** | 389.38 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 48297.936 | -99.89 | 3 |
| **vol inner wall mm3** | 11662.415 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 5218.283 | 0 | 100 | 3 |
| **vol outer wall mm3** | 5429.776 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 119.087 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 25820.621 | 0 | 100 | 3 |
| **vol top surface mm3** | 468.017 | 0 | 100 | 3 |
| filament mm | 20438.301 | 20079.948 | 1.78 | 2 |
| travel mm | 158645.916 | 193106.083 | -17.85 | 25 |
| retractions | 3001 | 2609 | 15.02 | 25 |
| **time s (naive)** | 5119.847 | 3659.934 | 39.89 | 5 |

### p1s / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 99 | 100 | -1 | 0 |
| **vol bottom surface mm3** | 81.092 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 2936.968 | -97.43 | 3 |
| **vol inner wall mm3** | 1150.502 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 345.641 | 0 | 100 | 3 |
| **vol outer wall mm3** | 576.663 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 858.092 | 0 | 100 | 3 |
| **vol top surface mm3** | 70.064 | 0 | 100 | 3 |
| **filament mm** | 1312.769 | 1221.049 | 7.51 | 2 |
| travel mm | 9911.554 | 8327.067 | 19.03 | 25 |
| **retractions** | 308 | 506 | -39.13 | 25 |
| **time s (naive)** | 652.674 | 479.676 | 36.07 | 5 |

### p1s / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 89 | 90 | -1.11 | 0 |
| **vol bottom surface mm3** | 19.112 | 0 | 100 | 3 |
| **vol bridge mm3** | 126.818 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 3148.759 | -97.6 | 3 |
| **vol inner wall mm3** | 1285.529 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 644.379 | 0 | 100 | 3 |
| **vol outer wall mm3** | 698.883 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 22.127 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 376.37 | 0 | 100 | 3 |
| **vol top surface mm3** | 135.875 | 0 | 100 | 3 |
| **filament mm** | 1407.161 | 1309.102 | 7.49 | 2 |
| travel mm | 16681.972 | 15141.953 | 10.17 | 25 |
| **retractions** | 808 | 1279 | -36.83 | 25 |
| time s (naive) | 522.061 | 533.435 | -2.13 | 5 |

### p1s / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 89 | 90 | -1.11 | 0 |
| **vol bottom surface mm3** | 19.112 | 0 | 100 | 3 |
| **vol bridge mm3** | 126.818 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 4625.967 | -98.37 | 3 |
| **vol inner wall mm3** | 1285.529 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 644.379 | 0 | 100 | 3 |
| **vol outer wall mm3** | 698.883 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 22.127 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 376.37 | 0 | 100 | 3 |
| **vol support mm3** | 970.288 | 0 | 100 | 3 |
| **vol support interface mm3** | 9.256 | 0 | 100 | 3 |
| **vol top surface mm3** | 135.875 | 0 | 100 | 3 |
| **filament mm** | 1814.408 | 1923.254 | -5.66 | 2 |
| travel mm | 23970.778 | 23448.564 | 2.23 | 25 |
| **retractions** | 7345 | 10411 | -29.45 | 25 |
| **time s (naive)** | 522.327 | 588.814 | -11.29 | 5 |

### p1s / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 699 | 700 | -0.14 | 0 |
| **vol bottom surface mm3** | 4.828 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 3698.578 | -97.96 | 3 |
| **vol inner wall mm3** | 2197.62 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 24.45 | 0 | 100 | 3 |
| **vol outer wall mm3** | 1227.262 | 0 | 100 | 3 |
| **vol skirt mm3** | 55.575 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 522.517 | 0 | 100 | 3 |
| **vol top surface mm3** | 7.33 | 0 | 100 | 3 |
| **filament mm** | 1710.863 | 1537.69 | 11.26 | 2 |
| travel mm | 14527.954 | 16244.403 | -10.57 | 25 |
| retractions | 7068 | 6440 | 9.75 | 25 |
| **time s (naive)** | 1032.669 | 2383.354 | -56.67 | 5 |

### p1s / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 449 | 450 | -0.22 | 0 |
| **vol bottom surface mm3** | 386.621 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 48319.106 | -99.84 | 3 |
| **vol inner wall mm3** | 11662.294 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 5214.491 | 0 | 100 | 3 |
| **vol outer wall mm3** | 5429.715 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 119.087 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 25820.435 | 0 | 100 | 3 |
| **vol top surface mm3** | 468.017 | 0 | 100 | 3 |
| filament mm | 20445.082 | 20088.75 | 1.77 | 2 |
| **travel mm** | 72023.873 | 52792.971 | 36.43 | 25 |
| retractions | 3006 | 2554 | 17.7 | 25 |
| **time s (naive)** | 3349.127 | 2933.397 | 14.17 | 5 |

### u1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 75.594 | 79.577 | -5.01 | 3 |
| **vol bridge mm3** | 0 | 93.415 | -100 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 595.412 | 594.198 | 0.2 | 3 |
| **vol internal solid infill mm3** | 383.691 | 338.59 | 13.32 | 3 |
| vol outer wall mm3 | 581.011 | 581.158 | -0.03 | 3 |
| **vol sparse infill mm3** | 1057.314 | 1128.665 | -6.32 | 3 |
| **vol top surface mm3** | 70.064 | 73.366 | -4.5 | 3 |
| **filament mm** | 1163.757 | 1216.094 | -4.3 | 2 |
| travel mm | 3942.609 | 4645.89 | -15.14 | 25 |
| **retractions** | 313 | 501 | -37.52 | 25 |
| **time s (naive)** | 697.042 | 434.091 | 60.58 | 5 |
| **time s (reported)** | 758 | 549 | 38.07 | 5 |

### u1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 23.53 | 27.533 | -14.54 | 3 |
| **vol bridge mm3** | 92.179 | 278.81 | -66.94 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 685.565 | 679.647 | 0.87 | 3 |
| **vol internal solid infill mm3** | 729.05 | 645.416 | 12.96 | 3 |
| vol outer wall mm3 | 704.456 | 701.964 | 0.36 | 3 |
| **vol overhang wall mm3** | 14.852 | 20.749 | -28.42 | 3 |
| vol sparse infill mm3 | 588.33 | 603.504 | -2.51 | 3 |
| **vol top surface mm3** | 135.875 | 144.225 | -5.79 | 3 |
| **filament mm** | 1251.378 | 1304.599 | -4.08 | 2 |
| travel mm | 11843.423 | 11051.249 | 7.17 | 25 |
| **retractions** | 840 | 1220 | -31.15 | 25 |
| **time s (naive)** | 572.244 | 421.629 | 35.72 | 5 |
| **time s (reported)** | 767 | 643 | 19.28 | 5 |

### u1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 23.53 | 27.533 | -14.54 | 3 |
| **vol bridge mm3** | 92.179 | 278.81 | -66.94 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 685.565 | 679.647 | 0.87 | 3 |
| **vol internal solid infill mm3** | 729.05 | 645.416 | 12.96 | 3 |
| vol outer wall mm3 | 704.456 | 701.964 | 0.36 | 3 |
| **vol overhang wall mm3** | 14.852 | 20.749 | -28.42 | 3 |
| vol sparse infill mm3 | 588.33 | 603.504 | -2.51 | 3 |
| vol support mm3 | 1386.972 | 1394.977 | -0.57 | 3 |
| **vol support interface mm3** | 94.601 | 120.157 | -21.27 | 3 |
| **vol top surface mm3** | 135.875 | 144.225 | -5.79 | 3 |
| **filament mm** | 1867.344 | 1934.518 | -3.47 | 2 |
| travel mm | 18076.247 | 19338.104 | -6.53 | 25 |
| **retractions** | 1598 | 10355 | -84.57 | 25 |
| **time s (naive)** | 599.482 | 478.44 | 25.3 | 5 |
| **time s (reported)** | 933 | 1221 | -23.59 | 5 |

### u1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 5.908 | 7.057 | -16.28 | 3 |
| **vol bridge mm3** | 0 | 8.958 | -100 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 1186.56 | 1177.879 | 0.74 | 3 |
| vol internal solid infill mm3 | 33.925 | 33.574 | 1.04 | 3 |
| vol outer wall mm3 | 1228.594 | 1227.184 | 0.11 | 3 |
| **vol skirt mm3** | 48.616 | 84.152 | -42.23 | 3 |
| **vol sparse infill mm3** | 925.051 | 1115.528 | -17.08 | 3 |
| **vol top surface mm3** | 7.33 | 8.332 | -12.03 | 3 |
| **filament mm** | 1443.516 | 1537.759 | -6.13 | 2 |
| **travel mm** | 7785.866 | 11698.161 | -33.44 | 25 |
| **retractions** | 7632 | 4994 | 52.82 | 25 |
| **time s (naive)** | 1448.245 | 2783.619 | -47.97 | 5 |
| **time s (reported)** | 1885 | 3107 | -39.33 | 5 |

### u1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 336.599 | 344.202 | -2.21 | 3 |
| **vol bridge mm3** | 0 | 662.753 | -100 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 5897.158 | 5893.009 | 0.07 | 3 |
| **vol internal solid infill mm3** | 5338.481 | 6023.372 | -11.37 | 3 |
| vol outer wall mm3 | 5439.66 | 5559.118 | -2.15 | 3 |
| **vol overhang wall mm3** | 118.81 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 27801.048 | 29407.99 | -5.46 | 3 |
| vol top surface mm3 | 464.769 | 471.457 | -1.42 | 3 |
| **filament mm** | 18888.682 | 20121.541 | -6.13 | 2 |
| **travel mm** | 34703.476 | 48686.328 | -28.72 | 25 |
| retractions | 2179 | 2516 | -13.39 | 25 |
| **time s (naive)** | 4483.091 | 2889.673 | 55.14 | 5 |
| **time s (reported)** | 5881 | 5338 | 10.17 | 5 |

### n4max / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 99 | 100 | -1 | 0 |
| **vol bottom surface mm3** | 79.223 | 60.936 | 30.01 | 3 |
| **vol bridge mm3** | 0 | 84.059 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1121.356 | 1171.958 | -4.32 | 3 |
| **vol internal solid infill mm3** | 394.244 | 251.936 | 56.49 | 3 |
| vol outer wall mm3 | 559.411 | 548.666 | 1.96 | 3 |
| **vol skirt mm3** | 0 | 12.895 | -100 | 3 |
| **vol sparse infill mm3** | 828.192 | 1074.907 | -22.95 | 3 |
| **vol top surface mm3** | 67.388 | 61.654 | 9.3 | 3 |
| **filament mm** | 1297.965 | 1388.265 | -6.5 | 2 |
| travel mm | 4425.739 | 4748.019 | -6.79 | 25 |
| **retractions** | 221 | 413 | -46.49 | 25 |
| **time s (naive)** | 396.685 | 838.023 | -52.66 | 5 |
| **time s (reported)** | 632 | 992 | -36.29 | 5 |

### n4max / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 89 | 90 | -1.11 | 0 |
| vol bottom surface mm3 | 19.032 | 19.208 | -0.92 | 3 |
| **vol bridge mm3** | 123.737 | 246.204 | -49.74 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1259.728 | 1329.805 | -5.27 | 3 |
| **vol internal solid infill mm3** | 728.488 | 1027.95 | -29.13 | 3 |
| vol outer wall mm3 | 678.069 | 663.51 | 2.19 | 3 |
| **vol overhang wall mm3** | 21.516 | 30.629 | -29.75 | 3 |
| **vol skirt mm3** | 0 | 21.326 | -100 | 3 |
| vol sparse infill mm3 | 352.63 | 362.068 | -2.61 | 3 |
| **vol top surface mm3** | 130.325 | 114.459 | 13.86 | 3 |
| **filament mm** | 1407.603 | 1616.158 | -12.9 | 2 |
| travel mm | 12101.217 | 11488.986 | 5.33 | 25 |
| **retractions** | 600 | 964 | -37.76 | 25 |
| **time s (naive)** | 378.111 | 864.045 | -56.24 | 5 |
| **time s (reported)** | 982 | 1210 | -18.84 | 5 |

### n4max / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 89 | 90 | -1.11 | 0 |
| vol bottom surface mm3 | 19.032 | 19.208 | -0.92 | 3 |
| **vol bridge mm3** | 123.737 | 246.204 | -49.74 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1259.728 | 1329.805 | -5.27 | 3 |
| **vol internal solid infill mm3** | 728.488 | 1027.95 | -29.13 | 3 |
| vol outer wall mm3 | 678.069 | 663.51 | 2.19 | 3 |
| **vol overhang wall mm3** | 21.516 | 30.629 | -29.75 | 3 |
| **vol skirt mm3** | 0 | 25.477 | -100 | 3 |
| vol sparse infill mm3 | 352.63 | 362.068 | -2.61 | 3 |
| **vol support mm3** | 1172.973 | 1692.301 | -30.69 | 3 |
| **vol support interface mm3** | 65.038 | 164.2 | -60.39 | 3 |
| **vol top surface mm3** | 130.325 | 114.459 | 13.86 | 3 |
| **filament mm** | 1922.309 | 2389.728 | -19.56 | 2 |
| travel mm | 16818.376 | 21648.594 | -22.31 | 25 |
| **retractions** | 1461 | 6364 | -77.04 | 25 |
| **time s (naive)** | 513.548 | 1088.613 | -52.83 | 5 |
| **time s (reported)** | 1277 | 2278 | -43.94 | 5 |

### n4max / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 699 | 700 | -0.14 | 0 |
| **vol bottom surface mm3** | 4.776 | 4.946 | -3.43 | 3 |
| **vol bridge mm3** | 0 | 6.754 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 2160.807 | 2229.159 | -3.07 | 3 |
| **vol internal solid infill mm3** | 28.48 | 21.724 | 31.1 | 3 |
| vol outer wall mm3 | 1190.447 | 1164.581 | 2.22 | 3 |
| **vol skirt mm3** | 56.94 | 84.839 | -32.88 | 3 |
| **vol sparse infill mm3** | 513.115 | 593.108 | -13.49 | 3 |
| **vol top surface mm3** | 6.96 | 5.08 | 37 | 3 |
| **filament mm** | 1677.01 | 1738.819 | -3.55 | 2 |
| travel mm | 7108.491 | 7851.92 | -9.47 | 25 |
| retractions | 4988 | 5714 | -12.71 | 25 |
| **time s (naive)** | 530.569 | 5238.885 | -89.87 | 5 |
| **time s (reported)** | 3579 | 5590 | -35.97 | 5 |

### n4max / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| **layers** | 449 | 450 | -0.22 | 0 |
| **vol bottom surface mm3** | 376.087 | 268.704 | 39.96 | 3 |
| **vol bridge mm3** | 0 | 624.549 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 11331.198 | 11719.856 | -3.32 | 3 |
| **vol internal solid infill mm3** | 7195.29 | 4216.572 | 70.64 | 3 |
| vol outer wall mm3 | 5266.859 | 5261.593 | 0.1 | 3 |
| **vol overhang wall mm3** | 115.515 | 0 | 100 | 3 |
| **vol skirt mm3** | 0 | 21.832 | -100 | 3 |
| **vol sparse infill mm3** | 24934.277 | 28942.863 | -13.85 | 3 |
| vol top surface mm3 | 452.71 | 446.32 | 1.43 | 3 |
| **filament mm** | 20681.191 | 21442.164 | -3.55 | 2 |
| travel mm | 51805.923 | 44828.676 | 15.56 | 25 |
| retractions | 2226 | 2269 | -1.9 | 25 |
| **time s (naive)** | 4016.522 | 4660.286 | -13.81 | 5 |
| **time s (reported)** | 12335 | 9126 | 35.16 | 5 |
