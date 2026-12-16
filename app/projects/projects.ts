export type Project = {
    slug: string;
    name: string;
    description: string;
    role?: string;
    years?: string;
    story: string[];
    links: [label: string, href: string][];
    gallery?: [filename: string, width: number, height: number, alt?: string][];
};

export const projects: Project[] = [
    {
        slug: 'lanschool',
        name: 'LanSchool',
        description: 'Classroom tools for teachers to monitor screens and manage student devices.',
        story: [
            'I led the team that built the teacher portal for LanSchool Air, Lenovo’s cloud-based classroom management software. I develop Angular features that let K–12 teachers monitor student screens and manage devices from a single dashboard.',
            'I co-developed On-Task Monitoring, which uses sentence similarity to compare student activity with the teacher’s class objective. We also used a language model to help teachers refine that objective before class.',
            'I managed integrations with Google Classroom, Clever, ClassLink and Azure Active Directory.',
        ],
        links: [
            ['Visit LanSchool Air', 'https://lanschool.com/solutions/lanschool-air'],
            [
                'On-Task Monitoring guide',
                'https://helpdesk.lanschoolair.com/portal/en/kb/articles/using-on-task-monitoring',
            ],
            ['LanSchool website', 'https://lanschool.com/'],
        ],
        gallery: [
            ['lanschool-1.jpg', 2732, 1536],
            ['lanschool-2.jpg', 2732, 1536],
            ['lanschool-3.jpg', 2732, 1536],
            ['lanschool-4.jpg', 2732, 1536],
            ['lanschool-5.jpg', 2732, 1536],
            ['lanschool-6.jpg', 2732, 1536],
            ['lanschool-7.jpg', 2732, 1536],
            ['lanschool-8.jpg', 2732, 1826],
        ],
        role: 'Full Stack Software Engineer · Lenovo Software',
    },
    {
        slug: 'carriernest',
        name: 'CarrierNest',
        description: 'Dispatch, driver apps and billing for small trucking fleets.',
        role: 'Lead engineer · Side project',
        years: '2025–2026',
        story: [
            'As lead engineer, I built CarrierNest from the ground up so independent truckers and small fleets could enter shipment details once and use them from dispatch through payment.',
            'I built a tool that reads a broker’s PDF rate confirmation and creates a draft load. A dispatcher can check the stops, dates and rate, then assign the load to a driver. The driver can see the assignment, update its status and upload proof of delivery from the iOS or Android app.',
            'I integrated GPS tracking and TruckX electronic logging devices. I also tied invoices, payments and driver settlements to the original load, so the office could see what had been delivered, billed and paid.',
        ],
        links: [
            ['Visit CarrierNest', 'https://carriernest.com/'],
            ['Driver app for iOS', 'https://apps.apple.com/us/app/carrier-nest/id6471352606'],
            ['Driver app for Android', 'https://play.google.com/store/apps/details?id=com.carriernest.driverapp'],
        ],
        gallery: [
            ['carriernest-1.png', 856, 856, 'PDF rate confirmation upload for a new load'],
            ['carriernest-2.png', 819, 819, 'Customer, rate and pickup details extracted from a rate confirmation'],
            ['carriernest-3.webp', 459, 998, 'Upcoming load assignment in the driver app'],
            ['carriernest-4.webp', 459, 998, 'Route stops and proof of delivery upload on iOS'],
        ],
    },
    {
        slug: 'joinvb',
        name: 'JoinVB.com',
        links: [['Open JoinVB.com', 'https://joinvb.com/']],
        description: 'Team signups and live court rotations for pickup volleyball.',
        role: 'Developer · React, TypeScript and Firebase',
        years: '2026',
        story: [
            'Our volleyball group uses JoinVB.com every week at open play. I built it so that when a game ends, everyone can see who’s up next and whether that team has enough players.',
            'Players open a link on their phones, choose a team and follow the rotation without installing an app or creating an account. The first player to join puts the team in line. If a court opens before the team has four players, the next ready team takes the court. The first team keeps its spot in line.',
            'Organizers can manage up to 20 teams across six courts. I used Firebase to keep the board in sync and prevent two players from claiming the same spot, even when they tap it at the same time.',
        ],
        gallery: [
            ['joinvb-1.png', 780, 1688, 'Mobile view of two active courts and the next team in line'],
            ['joinvb-2.png', 780, 1688, 'Waiting teams with open spots for players'],
            ['joinvb-3.png', 1440, 960, 'Organizer board for a two-court open play session'],
            ['joinvb-4.png', 1360, 910, 'End-of-game controls for rotating teams on court one'],
        ],
    },
    {
        slug: 'tradereps',
        name: 'TradeReps',
        links: [
            ['Try TradeReps', 'https://mannybatth.github.io/tradereps/'],
            ['Related project · TradingView Tools', '/projects/tradingview-tools'],
        ],
        description: 'A trading simulator for practicing strategies on historical gold charts.',
        role: 'Developer · React, TypeScript and IndexedDB',
        years: '2026',
        story: [
            'I built TradeReps to practice trading gold without risking money. The simulator hides what happened next so I can make a decision, replay the market one candle at a time and try a different plan on the same chart.',
            'The public demo runs entirely in your browser. You can explore over 179,000 one-minute price bars across six timeframes, drag your stop and targets on the chart, and replay a trade. I used IndexedDB to save progress on your device and track first attempts separately from retries.',
            'I also built an AI coach for the local version. It reviews each decision using only the chart data available at the time, so its feedback on the entry, stop and targets is independent of the outcome.',
        ],
        gallery: [
            ['tradereps-1.png', 1440, 990, 'Practice plan with entry, stop and two targets marked on the chart'],
            ['tradereps-2.png', 1440, 990, 'Candle replay with the practice orders in place'],
            ['tradereps-3.png', 1440, 930, 'AI coaching on a practice trade in the local version'],
        ],
    },
    {
        slug: 'tradingview-tools',
        name: 'TradingView Tools',
        links: [
            ['TradingView Desktop', 'https://www.tradingview.com/desktop/'],
            ['Tradovate', 'https://www.tradovate.com/'],
            ['Related project · TradeReps', '/projects/tradereps'],
        ],
        description: 'Strategy testing and automated order execution for gold futures.',
        role: 'Developer · Node.js, Python and SQLite',
        years: '2026',
        story: [
            'I built these tools to test and run four gold futures strategies without having to watch every chart and place each order by hand. They connect TradingView market data to a strategy engine that evaluates signals and manages trades.',
            'I can replay historical sessions to see when a strategy would have acted, then run it against incoming market data in simulation. For broker execution, the engine checks account limits before placing orders and manages exits according to the strategy’s rules.',
            'One challenge was handling a restart while orders were still open. I built a persistent order history so the engine can check its records against the broker, resume managing existing orders and avoid acting on the same signal twice.',
        ],
        gallery: [
            [
                'tradingview-tools-1.png',
                2087,
                874,
                'Historical gold replay with supply and demand zones on two timeframes',
            ],
            ['tradingview-tools-2.png', 2087, 922, 'Demand zone tooltip showing the factors behind a bounce estimate'],
            ['tradingview-tools-3.png', 2087, 962, 'Simulated entry and exit signals on the one-minute chart'],
            ['tradingview-tools-4.png', 2121, 962, 'Trend changes and trade levels on linked gold charts'],
        ],
    },
    {
        slug: 'airstack',
        name: 'AirStack',
        description: 'A shared directory of the software a team uses and how to access it.',
        story: [
            'I worked on the web app and Chrome extension for Lenovo’s AirStack. The web app gave teams a place to organize their software and share instructions. The extension let people add apps to their accounts and manage passwords as they browsed.',
        ],
        links: [
            [
                'Lenovo announcement',
                'https://news.lenovo.com/pressroom/press-releases/the-future-of-tech-stack-management/',
            ],
            ['Product site (archive)', 'https://web.archive.org/web/20210818035750/https://airstack.com/'],
        ],
        gallery: [
            ['airstack-1.jpg', 2048, 1536],
            ['airstack-2.jpg', 2048, 1536],
            ['airstack-3.jpg', 2048, 1536],
            ['airstack-4.jpg', 2048, 1536],
            ['airstack-5.jpg', 2048, 1536],
            ['airstack-6.png', 1209, 667],
            ['airstack-7.png', 945, 715],
            ['airstack-8.png', 807, 778],
            ['airstack-9.png', 680, 682],
            ['airstack-10.png', 966, 723],
            ['airstack-11.png', 1198, 962],
        ],
    },
    {
        slug: 'yikes-guest',
        name: 'yikes Guest App',
        description: 'Hands-free hotel room access and shared digital keys on iPhone.',
        story: [
            'I developed the iOS app that let guests unlock their hotel rooms over Bluetooth Low Energy and share digital keys. The app protected key data with AES-128 encryption.',
        ],
        links: [
            ['iOS source', 'https://github.com/mannybatth/GuestApp'],
            [
                'App Store (archive)',
                'https://web.archive.org/web/20190808100210/https://apps.apple.com/us/app/yikes/id537680360',
            ],
            ['yikes Staff App', '/projects/yikes-staff'],
        ],
        gallery: [
            ['yikes-guest-app-1.jpg', 480, 852],
            ['yikes-guest-app-2.jpg', 480, 852],
            ['yikes-guest-app-3.jpg', 480, 852],
            ['yikes-guest-app-4.jpg', 480, 852],
            ['yikes-guest-app-5.jpg', 480, 852],
            ['yikes-guest-app-6.jpg', 480, 852],
            ['yikes-guest-app-7.jpg', 480, 852],
        ],
    },
    {
        slug: 'yikes-staff',
        name: 'yikes Staff App',
        description: 'An iOS app for installing and maintaining hotel room locks.',
        story: [
            'I built a companion app for hotel staff to install hardware, update lock firmware over the air and configure RFID access. Staff could also use mobile keys, review unlock activity and check battery levels throughout the property.',
        ],
        links: [
            ['iOS source', 'https://github.com/mannybatth/StaffApp'],
            ['yikes Guest App', '/projects/yikes-guest'],
        ],
        gallery: [
            ['yikes-staff-app-1.jpg', 480, 854],
            ['yikes-staff-app-2.jpg', 480, 854],
            ['yikes-staff-app-3.jpg', 480, 854],
            ['yikes-staff-app-4.jpg', 480, 854],
            ['yikes-staff-app-5.jpg', 480, 854],
            ['yikes-staff-app-6.jpg', 480, 854],
            ['yikes-staff-app-7.jpg', 480, 854],
            ['yikes-staff-app-8.jpg', 480, 854],
            ['yikes-staff-app-9.jpg', 480, 854],
            ['yikes-staff-app-10.jpg', 480, 854],
            ['yikes-staff-app-11.jpg', 480, 854],
        ],
    },
    {
        slug: 'coursenetworking',
        name: 'CourseNetworking',
        description: 'Course discussions and social learning on iOS and Android.',
        story: [
            'I built the native iOS app for CourseNetworking, a social learning platform for students and instructors. I also worked with the team on the first Android release.',
        ],
        links: [
            ['Visit CourseNetworking', 'https://www.thecn.com'],
            ['iOS source', 'https://github.com/mannybatth/CNiPhoneApp'],
            ['Android source', 'https://github.com/mannybatth/CNAndroidApp'],
            [
                'App Store (archive)',
                'https://web.archive.org/web/20151127205459/https://itunes.apple.com/us/app/course-networking/id531484941',
            ],
            [
                'Google Play (archive)',
                'https://web.archive.org/web/20150603105417/https://play.google.com/store/apps/details?id=com.thecn.app',
            ],
        ],
        gallery: [
            ['cn-1.jpg', 480, 852],
            ['cn-2.jpg', 480, 852],
            ['cn-3.jpg', 480, 852],
            ['cn-4.jpg', 480, 852],
            ['cn-5.jpg', 480, 852],
            ['cn-6.jpg', 480, 852],
        ],
    },
    {
        slug: 'snapfix',
        name: 'Google Glass SnapFix',
        description: 'Home repair requests submitted by taking a photo with Google Glass.',
        story: [
            'My team won first place at Angie’s List Hack Day with a Google Glass app for SnapFix. Taking a photo sent the image and the homeowner’s contact information to SnapFix so the team could follow up and schedule a repair.',
        ],
        links: [['Google Glass source', 'https://github.com/mannybatth/Google-Glass-SnapFix']],
        gallery: [
            ['snapfix-1.jpg', 804, 480],
            ['snapfix-2.jpg', 804, 480],
            ['snapfix-3.jpg', 804, 480],
            ['snapfix-4.jpg', 804, 480],
            ['snapfix-5.jpg', 804, 480],
            ['snapfix-6.jpg', 804, 480],
            ['snapfix-7.jpg', 804, 480],
            ['snapfix-8.jpg', 804, 480],
            ['snapfix-9.jpg', 804, 480],
            ['snapfix-10.jpg', 804, 480],
            ['snapfix-11.jpg', 804, 480],
            ['snapfix-12.jpg', 804, 480],
            ['snapfix-13.jpg', 804, 480],
            ['snapfix-14.jpg', 804, 480],
            ['snapfix-15.jpg', 804, 480],
            ['snapfix-16.jpg', 804, 480],
            ['snapfix-17.jpg', 804, 480],
        ],
    },
    {
        slug: 'burn-journey',
        name: 'Burn Journey',
        description: 'An interactive iPad guide for children preparing for hospital care.',
        story: [
            'I developed Burn Journey to help children learn what to expect during bandage changes and visits to the operating room. Games introduce children to the people, rooms and equipment they’ll encounter in the hospital.',
        ],
        links: [
            [
                'App Store (archive)',
                'https://web.archive.org/web/20160324202636/https://itunes.apple.com/us/app/burn-journey/id631056629?mt=8',
            ],
        ],
        gallery: [
            ['burn-journey-1.jpg', 1024, 768],
            ['burn-journey-2.jpg', 1024, 768],
            ['burn-journey-3.jpg', 1024, 768],
            ['burn-journey-4.jpg', 1024, 768],
            ['burn-journey-5.jpg', 1024, 768],
            ['burn-journey-6.jpg', 1024, 768],
            ['burn-journey-7.jpg', 1024, 768],
            ['burn-journey-8.jpg', 1024, 768],
            ['burn-journey-9.jpg', 1024, 768],
            ['burn-journey-10.jpg', 1024, 768],
        ],
    },
    {
        slug: 'panda-toss',
        name: 'PandaToss',
        description: 'An arcade game for iOS where players launch a panda for distance.',
        story: [
            'I built PandaToss for iOS. The challenge is to launch a panda as far as possible and beat the distance from the previous attempt.',
        ],
        links: [['iOS source', 'https://github.com/mannybatth/PandaToss']],
        gallery: [
            ['panda-toss-1.jpg', 854, 480],
            ['panda-toss-2.jpg', 854, 480],
            ['panda-toss-3.jpg', 854, 480],
            ['panda-toss-4.jpg', 854, 480],
        ],
    },
    {
        slug: 'indy-food-trucks',
        name: 'IndyFoodTrucks',
        description: 'A location-based guide to nearby food trucks in Indianapolis.',
        story: [
            'I built an iPhone app that used a diner’s location to find nearby food trucks in Indianapolis. The project took second place at Appirio’s FeedTheHack hackathon.',
        ],
        links: [
            ['iOS source', 'https://github.com/mannybatth/IndyFoodTruck-iOS'],
            [
                'FeedTheHack recap (archive)',
                'https://web.archive.org/web/20140826211010/https://www.topcoder.com/blog/feedthehack-hackathon/',
            ],
        ],
        gallery: [
            ['indy-food-truck-1.jpg', 480, 854],
            ['indy-food-truck-2.jpg', 480, 854],
            ['indy-food-truck-3.jpg', 480, 854],
            ['indy-food-truck-4.jpg', 480, 854],
            ['indy-food-truck-5.jpg', 480, 854],
        ],
    },
    {
        slug: 'smartclip',
        name: 'SmartClip',
        description: 'A Chrome extension for saving text, images and links to read later.',
        story: [
            'My teammate and I built SmartClip with the SmartFile API. Readers could select parts of an article and save them together in a SmartClip account. Our two-person team won the $10,000 grand prize at the 2013 SmartFile Platform Bake-Off.',
        ],
        links: [
            [
                'SmartFile award announcement',
                'https://news.cision.com/smartfile/r/smartfile-announces-winners-of-2013-smartfile-platform-bake-off%2Cc9408228',
            ],
        ],
        gallery: [
            ['smartclip-1.png', 1116, 558],
            ['smartclip-2.png', 1004, 502],
        ],
    },
    {
        slug: 'autopi',
        name: 'AutoPi',
        description: 'Remote home controls, device schedules and a live camera feed.',
        story: [
            'I worked on a home automation system that connected a Django web app to a Raspberry Pi. Homeowners could turn lights, blinds and door alarms on or off, schedule changes and watch live video from a browser.',
        ],
        links: [['Android source', 'https://github.com/mannybatth/AutoPiAndroid']],
        gallery: [['auto-pi-1.png', 320, 97]],
    },
];
