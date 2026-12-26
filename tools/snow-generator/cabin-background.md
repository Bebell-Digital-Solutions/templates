 <!-- Background Scene Layer -->
    <div id="sceneContainer" class="scene-container">
        <!-- SVG Winter Night Cabin Scene (blurred via CSS to create dreamy bokeh backdrop) -->
        <svg class="blurred-backdrop" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <!-- Soft radial glow for the full moon -->
                <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#fffdf4" stop-opacity="0.95" />
                    <stop offset="45%" stop-color="#e8e5d8" stop-opacity="0.7" />
                    <stop offset="100%" stop-color="#2c4657" stop-opacity="0" />
                </radialGradient>

                <!-- Warm amber glow radiating from cabin doorway/window -->
                <radialGradient id="cabinLightGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#ffdfa3" stop-opacity="0.95" />
                    <stop offset="40%" stop-color="#f0be7a" stop-opacity="0.65" />
                    <stop offset="100%" stop-color="#5a3822" stop-opacity="0" />
                </radialGradient>

                <!-- Soft atmospheric mist gradient behind trees -->
                <linearGradient id="snowGroundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#7c8f9c" />
                    <stop offset="45%" stop-color="#657886" />
                    <stop offset="100%" stop-color="#4e616f" />
                </linearGradient>

                <!-- Distant snowy ridge/trees haze -->
                <linearGradient id="midHaze" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#3c5463" stop-opacity="0.5" />
                    <stop offset="100%" stop-color="#223542" stop-opacity="0.85" />
                </linearGradient>
            </defs>

            <!-- Soft glowing full moon in upper-left quadrant -->
            <circle cx="170" cy="195" r="115" fill="url(#moonGlow)" opacity="0.45" />
            <circle cx="170" cy="195" r="52" fill="#f7f4e6" opacity="0.92" />

            <!-- Soft misty hills / distant snow-covered trees on right -->
            <ellipse cx="830" cy="610" rx="220" ry="260" fill="#465b68" opacity="0.55" />
            <ellipse cx="520" cy="640" rx="260" ry="200" fill="#324856" opacity="0.5" />

            <!-- Dark evergreen / pine tree silhouettes (center and right midground) -->
            <!-- Tall center pine -->
            <g fill="#1c2a31">
                <polygon points="455,210 385,480 525,480" />
                <polygon points="455,340 365,640 545,640" />
                <polygon points="455,480 350,835 560,835" />
            </g>

            <!-- Secondary pine slightly left of center -->
            <g fill="#22333d" opacity="0.85">
                <polygon points="355,360 300,620 410,620" />
                <polygon points="355,510 285,820 425,820" />
            </g>

            <!-- Right-side dark pine cluster -->
            <g fill="#1d282e">
                <polygon points="735,470 650,700 820,700" />
                <polygon points="735,580 620,840 850,840" />
                <polygon points="940,420 845,760 1035,760" />
                <polygon points="940,560 825,860 1055,860" />
            </g>

            <!-- Rustic wooden cabin silhouette in lower-left -->
            <g id="cabin">
                <!-- Cabin main body -->
                <rect x="20" y="620" width="295" height="235" fill="#4b352a" />
                <!-- Darker shadow side of cabin -->
                <rect x="210" y="635" width="115" height="220" fill="#3a2a23" />

                <!-- Pitched roof structure -->
                <polygon points="120,445 -40,655 345,655" fill="#433834" />
                <!-- Snow-dusted roof cap -->
                <polygon points="120,445 -25,635 15,645 125,495 310,655 348,645" fill="#7c8f9c" opacity="0.85" />

                <!-- Warm amber glowing doorway and window -->
                <ellipse cx="165" cy="760" rx="115" ry="95" fill="url(#cabinLightGlow)" />
                <!-- Glowing doorway -->
                <rect x="132" y="705" width="66" height="125" rx="8" fill="#f0be7a" />
                <rect x="144" y="720" width="42" height="95" rx="6" fill="#ffe6b5" opacity="0.85" />
                <!-- Smaller warm window on left -->
                <rect x="40" y="705" width="48" height="46" rx="6" fill="#d99a52" opacity="0.8" />
            </g>

            <!-- Soft grey-blue snowy ground bank across bottom ~15% -->
            <path d="M -50,845 Q 250,815 550,845 T 1050,835 L 1050,1050 L -50,1050 Z" fill="url(#snowGroundGrad)" />
            <path d="M -50,895 Q 350,875 700,900 T 1050,885 L 1050,1050 L -50,1050 Z" fill="#5c707e" opacity="0.7" />
        </svg>
    </div>
