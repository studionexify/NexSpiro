# Parity table: NexSpiro vs OrcaSlicer 2.3.2 (build c724a3f5)

Reference: tests/golden/ref/orca-2.3.2 (the user's own Orca exports; 0.20 mm Standard, PLA). Tolerances from the Core spec: layers exact, feature volume ±3 %, filament ±2 %, time ±5 %. Regenerate: `npx vite-node tools/compare/parity.ts`.

**73 of 292 metrics within tolerance (25 %).**

| case | layers (ours/Orca) | filament length | time | metrics in tolerance |
|---|---|---|---|---|
| a1 / cube | 100/100 | -4.89% | 12.5% | 1/12 |
| a1 / bridge | 90/90 | -4.57% | -2.54% | 3/14 |
| a1 / bridge + support | 90/90 | -17.33% | -8.85% | 2/16 |
| a1 / tower | 700/700 | -6.38% | -32.24% | 2/13 |
| a1 / vase | 450/450 | -6.41% | 33.8% | 3/13 |
| p1s / cube | 100/100 | -4.99% | 34.23% | 2/12 |
| p1s / bridge | 90/90 | -4.67% | -1% | 3/14 |
| p1s / bridge + support | 90/90 | -17.29% | -2.46% | 3/16 |
| p1s / tower | 700/700 | -6.36% | -54.2% | 2/13 |
| p1s / vase | 450/450 | -6.41% | 8.79% | 2/13 |
| u1 / cube | 100/100 | -4.85% | 38.25% | 5/14 |
| u1 / bridge | 90/90 | -5.02% | 19.13% | 5/15 |
| u1 / bridge + support | 90/90 | -2.5% | -23.01% | 5/17 |
| u1 / tower | 700/700 | -6.84% | -38.24% | 5/15 |
| u1 / vase | 450/450 | -6.38% | 8.84% | 7/15 |
| n4max / cube | 100/100 | -8.31% | -33.77% | 4/15 |
| n4max / bridge | 90/90 | -6.76% | -7.6% | 5/16 |
| n4max / bridge + support | 90/90 | -8.17% | -24.89% | 4/18 |
| n4max / tower | 700/700 | 51.54% | -30.98% | 3/15 |
| n4max / vase | 450/450 | -6.23% | 4.02% | 7/16 |

## Most frequent failures
- vol sparse infill mm3: 20 cases
- filament mm: 20 cases
- vol bottom surface mm3: 19 cases
- vol internal solid infill mm3: 19 cases
- vol top surface mm3: 18 cases
- time s (naive): 17 cases
- vol inner wall mm3: 15 cases
- vol bridge mm3: 14 cases
- retractions: 13 cases
- vol outer wall mm3: 12 cases
- vol overhang wall mm3: 12 cases
- vol custom mm3: 10 cases
- time s (reported): 9 cases
- travel mm: 7 cases
- vol skirt mm3: 6 cases
- vol support mm3: 4 cases
- vol support interface mm3: 4 cases

## Detail
### a1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 60.829 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 2914.856 | -98.21 | 3 |
| **vol inner wall mm3** | 591.444 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 381.367 | 0 | 100 | 3 |
| **vol outer wall mm3** | 579.695 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 1035.789 | 0 | 100 | 3 |
| **vol top surface mm3** | 70.804 | 0 | 100 | 3 |
| **filament mm** | 1152.557 | 1211.856 | -4.89 | 2 |
| **travel mm** | 30788.289 | 46329.821 | -33.55 | 25 |
| **retractions** | 345 | 509 | -32.22 | 25 |
| **time s (naive)** | 741.235 | 658.847 | 12.5 | 5 |

### a1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 19.2 | 0 | 100 | 3 |
| **vol bridge mm3** | 90.721 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 3126.923 | -98.33 | 3 |
| **vol inner wall mm3** | 678.128 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 717.663 | 0 | 100 | 3 |
| **vol outer wall mm3** | 703.182 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 14.828 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 570.287 | 0 | 100 | 3 |
| **vol top surface mm3** | 137.737 | 0 | 100 | 3 |
| **filament mm** | 1240.62 | 1300.024 | -4.57 | 2 |
| travel mm | 37302.483 | 46167.317 | -19.2 | 25 |
| **retractions** | 791 | 1281 | -38.25 | 25 |
| time s (naive) | 670.382 | 687.832 | -2.54 | 5 |

### a1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 19.2 | 0 | 100 | 3 |
| **vol bridge mm3** | 90.721 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 4604.131 | -98.86 | 3 |
| **vol inner wall mm3** | 678.128 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 717.663 | 0 | 100 | 3 |
| **vol outer wall mm3** | 703.182 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 14.828 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 570.287 | 0 | 100 | 3 |
| **vol support mm3** | 773.874 | 0 | 100 | 3 |
| **vol support interface mm3** | 48.407 | 0 | 100 | 3 |
| **vol top surface mm3** | 137.737 | 0 | 100 | 3 |
| **filament mm** | 1582.484 | 1914.175 | -17.33 | 2 |
| travel mm | 46784.27 | 54499.945 | -14.16 | 25 |
| **retractions** | 1244 | 10413 | -88.05 | 25 |
| **time s (naive)** | 659.813 | 723.853 | -8.85 | 5 |

### a1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.839 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 3675.729 | -98.58 | 3 |
| **vol inner wall mm3** | 1172.197 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 33.37 | 0 | 100 | 3 |
| **vol outer wall mm3** | 1229.185 | 0 | 100 | 3 |
| **vol skirt mm3** | 36.053 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 905.867 | 0 | 100 | 3 |
| **vol top surface mm3** | 7.508 | 0 | 100 | 3 |
| **filament mm** | 1430.732 | 1528.191 | -6.38 | 2 |
| **travel mm** | 170443.933 | 269769.536 | -36.82 | 25 |
| retractions | 7638 | 6442 | 18.57 | 25 |
| **time s (naive)** | 2428.95 | 3584.787 | -32.24 | 5 |

### a1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| **vol bottom surface mm3** | 269.229 | 0 | 100 | 3 |
| **vol custom mm3** | 52.296 | 48297.936 | -99.89 | 3 |
| **vol inner wall mm3** | 5884.836 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 5326.935 | 0 | 100 | 3 |
| **vol outer wall mm3** | 5437.247 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 27646.599 | 0 | 100 | 3 |
| **vol top surface mm3** | 467.459 | 0 | 100 | 3 |
| **filament mm** | 18793.285 | 20079.948 | -6.41 | 2 |
| travel mm | 149006.388 | 193106.083 | -22.84 | 25 |
| retractions | 2177 | 2609 | -16.56 | 25 |
| **time s (naive)** | 4897.134 | 3659.934 | 33.8 | 5 |

### p1s / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 59.803 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 2936.968 | -97.43 | 3 |
| **vol inner wall mm3** | 591.39 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 377.637 | 0 | 100 | 3 |
| **vol outer wall mm3** | 579.641 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 1035.568 | 0 | 100 | 3 |
| **vol top surface mm3** | 70.804 | 0 | 100 | 3 |
| **filament mm** | 1160.101 | 1221.049 | -4.99 | 2 |
| travel mm | 8234.772 | 8327.067 | -1.11 | 25 |
| **retractions** | 349 | 506 | -31.03 | 25 |
| **time s (naive)** | 643.862 | 479.676 | 34.23 | 5 |

### p1s / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 18.155 | 0 | 100 | 3 |
| **vol bridge mm3** | 90.721 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 3148.759 | -97.6 | 3 |
| **vol inner wall mm3** | 677.97 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 713.794 | 0 | 100 | 3 |
| **vol outer wall mm3** | 703.024 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 14.821 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 570.066 | 0 | 100 | 3 |
| **vol top surface mm3** | 137.737 | 0 | 100 | 3 |
| **filament mm** | 1248.009 | 1309.102 | -4.67 | 2 |
| travel mm | 14805.611 | 15141.953 | -2.22 | 25 |
| **retractions** | 767 | 1279 | -40.03 | 25 |
| time s (naive) | 528.12 | 533.435 | -1 | 5 |

### p1s / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 18.155 | 0 | 100 | 3 |
| **vol bridge mm3** | 90.721 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 4625.967 | -98.37 | 3 |
| **vol inner wall mm3** | 677.97 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 713.794 | 0 | 100 | 3 |
| **vol outer wall mm3** | 703.024 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 14.821 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 570.066 | 0 | 100 | 3 |
| **vol support mm3** | 775.827 | 0 | 100 | 3 |
| **vol support interface mm3** | 48.407 | 0 | 100 | 3 |
| **vol top surface mm3** | 137.737 | 0 | 100 | 3 |
| **filament mm** | 1590.686 | 1923.254 | -17.29 | 2 |
| travel mm | 18798.787 | 23448.564 | -19.83 | 25 |
| **retractions** | 1222 | 10411 | -88.26 | 25 |
| time s (naive) | 574.348 | 588.814 | -2.46 | 5 |

### p1s / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 4.621 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 3698.578 | -97.96 | 3 |
| **vol inner wall mm3** | 1172.155 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 32.377 | 0 | 100 | 3 |
| **vol outer wall mm3** | 1229.143 | 0 | 100 | 3 |
| **vol skirt mm3** | 36.053 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 905.821 | 0 | 100 | 3 |
| **vol top surface mm3** | 7.508 | 0 | 100 | 3 |
| **filament mm** | 1439.833 | 1537.69 | -6.36 | 2 |
| **travel mm** | 12113.176 | 16244.403 | -25.43 | 25 |
| retractions | 7642 | 6440 | 18.66 | 25 |
| **time s (naive)** | 1091.655 | 2383.354 | -54.2 | 5 |

### p1s / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| **vol bottom surface mm3** | 267.113 | 0 | 100 | 3 |
| **vol custom mm3** | 75.526 | 48319.106 | -99.84 | 3 |
| **vol inner wall mm3** | 5884.794 | 0 | 100 | 3 |
| **vol internal solid infill mm3** | 5322.802 | 0 | 100 | 3 |
| **vol outer wall mm3** | 5437.205 | 0 | 100 | 3 |
| **vol overhang wall mm3** | 118.547 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 27646.38 | 0 | 100 | 3 |
| **vol top surface mm3** | 467.459 | 0 | 100 | 3 |
| **filament mm** | 18800.219 | 20088.75 | -6.41 | 2 |
| **travel mm** | 38034.506 | 52792.971 | -27.96 | 25 |
| retractions | 2182 | 2554 | -14.57 | 25 |
| **time s (naive)** | 3191.326 | 2933.397 | 8.79 | 5 |

### u1 / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 75.313 | 79.577 | -5.36 | 3 |
| **vol bridge mm3** | 0 | 93.415 | -100 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 592.836 | 594.198 | -0.23 | 3 |
| **vol internal solid infill mm3** | 379.748 | 338.59 | 12.16 | 3 |
| vol outer wall mm3 | 581.158 | 581.158 | 0 | 3 |
| **vol sparse infill mm3** | 1047.384 | 1128.665 | -7.2 | 3 |
| **vol top surface mm3** | 70.804 | 73.366 | -3.49 | 3 |
| **filament mm** | 1157.171 | 1216.094 | -4.85 | 2 |
| travel mm | 4235.344 | 4645.89 | -8.84 | 25 |
| **retractions** | 342 | 501 | -31.74 | 25 |
| **time s (naive)** | 696.841 | 434.091 | 60.53 | 5 |
| **time s (reported)** | 759 | 549 | 38.25 | 5 |

### u1 / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 23.253 | 27.533 | -15.55 | 3 |
| **vol bridge mm3** | 91.211 | 278.81 | -67.29 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.521 | 679.647 | -0.02 | 3 |
| **vol internal solid infill mm3** | 718.971 | 645.416 | 11.4 | 3 |
| vol outer wall mm3 | 704.805 | 701.964 | 0.4 | 3 |
| **vol overhang wall mm3** | 14.828 | 20.749 | -28.54 | 3 |
| **vol sparse infill mm3** | 573.885 | 603.504 | -4.91 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1239.061 | 1304.599 | -5.02 | 2 |
| travel mm | 11341.98 | 11051.249 | 2.63 | 25 |
| **retractions** | 791 | 1220 | -35.16 | 25 |
| **time s (naive)** | 575.863 | 421.629 | 36.58 | 5 |
| **time s (reported)** | 766 | 643 | 19.13 | 5 |

### u1 / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 23.253 | 27.533 | -15.55 | 3 |
| **vol bridge mm3** | 91.211 | 278.81 | -67.29 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 679.521 | 679.647 | -0.02 | 3 |
| **vol internal solid infill mm3** | 718.971 | 645.416 | 11.4 | 3 |
| vol outer wall mm3 | 704.805 | 701.964 | 0.4 | 3 |
| **vol overhang wall mm3** | 14.828 | 20.749 | -28.54 | 3 |
| **vol sparse infill mm3** | 573.885 | 603.504 | -4.91 | 3 |
| **vol support mm3** | 1462.005 | 1394.977 | 4.8 | 3 |
| **vol support interface mm3** | 94.601 | 120.157 | -21.27 | 3 |
| **vol top surface mm3** | 137.737 | 144.225 | -4.5 | 3 |
| **filament mm** | 1886.223 | 1934.518 | -2.5 | 2 |
| travel mm | 17357.061 | 19338.104 | -10.24 | 25 |
| **retractions** | 1547 | 10355 | -85.06 | 25 |
| **time s (naive)** | 607.396 | 478.44 | 26.95 | 5 |
| **time s (reported)** | 940 | 1221 | -23.01 | 5 |

### u1 / tower
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 700 | 700 | 0 | 0 |
| **vol bottom surface mm3** | 5.85 | 7.057 | -17.1 | 3 |
| **vol bridge mm3** | 0 | 8.958 | -100 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 1172.588 | 1177.879 | -0.45 | 3 |
| vol internal solid infill mm3 | 32.937 | 33.574 | -1.9 | 3 |
| vol outer wall mm3 | 1229.573 | 1227.184 | 0.19 | 3 |
| **vol skirt mm3** | 49.731 | 84.152 | -40.9 | 3 |
| **vol sparse infill mm3** | 911.451 | 1115.528 | -18.29 | 3 |
| **vol top surface mm3** | 7.508 | 8.332 | -9.89 | 3 |
| **filament mm** | 1432.563 | 1537.759 | -6.84 | 2 |
| **travel mm** | 7753.612 | 11698.161 | -33.72 | 25 |
| **retractions** | 7636 | 4994 | 52.9 | 25 |
| **time s (naive)** | 1496.253 | 2783.619 | -46.25 | 5 |
| **time s (reported)** | 1919 | 3107 | -38.24 | 5 |

### u1 / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| vol bottom surface mm3 | 336.082 | 344.202 | -2.36 | 3 |
| **vol bridge mm3** | 0 | 662.753 | -100 | 3 |
| vol custom mm3 | 36.079 | 36.079 | 0 | 3 |
| vol inner wall mm3 | 5888.196 | 5893.009 | -0.08 | 3 |
| **vol internal solid infill mm3** | 5324.723 | 6023.372 | -11.6 | 3 |
| vol outer wall mm3 | 5440.31 | 5559.118 | -2.14 | 3 |
| **vol overhang wall mm3** | 118.826 | 0 | 100 | 3 |
| **vol sparse infill mm3** | 27701.607 | 29407.99 | -5.8 | 3 |
| vol top surface mm3 | 466.381 | 471.457 | -1.08 | 3 |
| **filament mm** | 18838.625 | 20121.541 | -6.38 | 2 |
| **travel mm** | 35086.082 | 48686.328 | -27.93 | 25 |
| retractions | 2183 | 2516 | -13.24 | 25 |
| **time s (naive)** | 4487.637 | 2889.673 | 55.3 | 5 |
| **time s (reported)** | 5810 | 5338 | 8.84 | 5 |

### n4max / cube
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 100 | 100 | 0 | 0 |
| **vol bottom surface mm3** | 56.606 | 60.936 | -7.11 | 3 |
| **vol bridge mm3** | 0 | 84.059 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1122.814 | 1171.958 | -4.19 | 3 |
| **vol internal solid infill mm3** | 343.24 | 251.936 | 36.24 | 3 |
| **vol outer wall mm3** | 532.204 | 548.666 | -3 | 3 |
| vol skirt mm3 | 12.83 | 12.895 | -0.5 | 3 |
| **vol sparse infill mm3** | 852.469 | 1074.907 | -20.69 | 3 |
| **vol top surface mm3** | 69.267 | 61.654 | 12.35 | 3 |
| **filament mm** | 1272.861 | 1388.265 | -8.31 | 2 |
| travel mm | 4486.556 | 4748.019 | -5.51 | 25 |
| **retractions** | 234 | 413 | -43.34 | 25 |
| **time s (naive)** | 529.737 | 838.023 | -36.79 | 5 |
| **time s (reported)** | 657 | 992 | -33.77 | 5 |

### n4max / bridge
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 16.247 | 19.208 | -15.42 | 3 |
| **vol bridge mm3** | 75.342 | 246.204 | -69.4 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1260.789 | 1329.805 | -5.19 | 3 |
| **vol internal solid infill mm3** | 1115.64 | 1027.95 | 8.53 | 3 |
| vol outer wall mm3 | 646.211 | 663.51 | -2.61 | 3 |
| **vol overhang wall mm3** | 21.133 | 30.629 | -31 | 3 |
| **vol skirt mm3** | 17.797 | 21.326 | -16.55 | 3 |
| **vol sparse infill mm3** | 264.309 | 362.068 | -27 | 3 |
| **vol top surface mm3** | 135.064 | 114.459 | 18 | 3 |
| **filament mm** | 1506.971 | 1616.158 | -6.76 | 2 |
| travel mm | 13234.75 | 11488.986 | 15.2 | 25 |
| retractions | 850 | 964 | -11.83 | 25 |
| **time s (naive)** | 463.913 | 864.045 | -46.31 | 5 |
| **time s (reported)** | 1118 | 1210 | -7.6 | 5 |

### n4max / bridge + support
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 90 | 90 | 0 | 0 |
| **vol bottom surface mm3** | 16.247 | 19.208 | -15.42 | 3 |
| **vol bridge mm3** | 75.342 | 246.204 | -69.4 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 1260.789 | 1329.805 | -5.19 | 3 |
| **vol internal solid infill mm3** | 1115.64 | 1027.95 | 8.53 | 3 |
| vol outer wall mm3 | 646.211 | 663.51 | -2.61 | 3 |
| **vol overhang wall mm3** | 21.133 | 30.629 | -31 | 3 |
| **vol skirt mm3** | 36.654 | 25.477 | 43.87 | 3 |
| **vol sparse infill mm3** | 264.309 | 362.068 | -27 | 3 |
| **vol support mm3** | 1501.4 | 1692.301 | -11.28 | 3 |
| **vol support interface mm3** | 133.458 | 164.2 | -18.72 | 3 |
| **vol top surface mm3** | 135.064 | 114.459 | 18 | 3 |
| **filament mm** | 2194.506 | 2389.728 | -8.17 | 2 |
| travel mm | 18726.432 | 21648.594 | -13.5 | 25 |
| **retractions** | 1779 | 6364 | -72.05 | 25 |
| **time s (naive)** | 898.332 | 1088.613 | -17.48 | 5 |
| **time s (reported)** | 1711 | 2278 | -24.89 | 5 |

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
| **time s (naive)** | 803.217 | 5238.885 | -84.67 | 5 |
| **time s (reported)** | 3858 | 5590 | -30.98 | 5 |

### n4max / vase
| metric | NexSpiro | Orca | diff % | tol % |
|---|---|---|---|---|
| layers | 450 | 450 | 0 | 0 |
| **vol bottom surface mm3** | 256.58 | 268.704 | -4.51 | 3 |
| **vol bridge mm3** | 0 | 624.549 | -100 | 3 |
| vol custom mm3 | 72.158 | 72.158 | 0 | 3 |
| **vol inner wall mm3** | 11332.452 | 11719.856 | -3.31 | 3 |
| **vol internal solid infill mm3** | 5961.483 | 4216.572 | 41.38 | 3 |
| **vol outer wall mm3** | 4930.737 | 5261.593 | -6.29 | 3 |
| **vol overhang wall mm3** | 173.02 | 0 | 100 | 3 |
| vol skirt mm3 | 21.559 | 21.832 | -1.25 | 3 |
| **vol sparse infill mm3** | 25158.93 | 28942.863 | -13.07 | 3 |
| vol top surface mm3 | 454.843 | 446.32 | 1.91 | 3 |
| **filament mm** | 20106.484 | 21442.164 | -6.23 | 2 |
| travel mm | 50511.336 | 44828.676 | 12.68 | 25 |
| retractions | 2123 | 2269 | -6.43 | 25 |
| **time s (naive)** | 4151.491 | 4660.286 | -10.92 | 5 |
| time s (reported) | 9493 | 9126 | 4.02 | 5 |
