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
        description: 'A classroom dashboard for monitoring student screens and spotting off-task activity.',
        story: [
            'I led the team that built the teacher portal for LanSchool Air, Lenovo’s cloud-based classroom management software. I develop Angular features that let K–12 teachers view student screens and manage devices from one dashboard.',
            'I co-developed On-Task Monitoring so teachers can see who might need help without watching every screen. It uses sentence similarity to compare student activity with the class objective. We used a separate language model to help teachers refine the wording of that objective.',
            'I also managed integrations with Google Classroom, Clever, ClassLink and Azure Active Directory for class rosters and sign-in.',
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
        description: 'Freight dispatch, driver updates and invoicing for small trucking fleets.',
        role: 'Lead engineer · Side project',
        years: '2025–2026',
        story: [
            'As lead engineer, I built CarrierNest from the ground up so owner-operators and small fleets could manage a shipment from dispatch through payment without retyping the same details.',
            'I built a tool that turns a broker’s PDF rate confirmation into a draft load. Dispatchers can check the stops, dates and rate, then assign the load. Drivers receive the assignment, update its status and upload proof of delivery through the iOS and Android apps.',
            'I integrated GPS tracking and TruckX electronic logging devices. I also connected delivery documents, invoices, payments and driver settlements to each load so the office could bill the broker and track outstanding balances.',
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
        description: 'Live team signups, waiting lists and court rotations for pickup volleyball.',
        role: 'Developer · React, TypeScript and Firebase',
        years: '2026',
        story: [
            'Our volleyball group uses JoinVB.com every week at open play. I built it so players can see which teams are on court, who’s next and where there’s an open spot.',
            'Players follow a link and tap a spot to join without installing an app or creating an account. Several players can share one phone. The first signup puts a team in line. If it has fewer than four players when a court opens, the next ready team plays and the first team keeps its place.',
            'Organizers can run up to 20 teams across six courts. I used Firebase Realtime Database to keep everyone’s board in sync and prevent two players from claiming the same spot.',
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
            'I built TradeReps to practice trading gold without risking money. The simulator hides future prices while I plan a trade. I can then replay the market one candle at a time and go back to try another approach on the same chart.',
            'The public demo runs entirely in the browser. I used TradingView’s Lightweight Charts to let traders switch between six timeframes using the same dataset of over 179,000 one-minute price bars. Traders can drag stops and targets directly on the chart. IndexedDB saves progress on the device and tracks first attempts separately from retries.',
            'I also built an AI coach for the local version. It reviews the entry, stop and targets using only the information available when the trader made the decision.',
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
        description: 'Automated gold futures trading with TradingView signals and Tradovate execution.',
        role: 'Developer · Node.js, Python and SQLite',
        years: '2026',
        story: [
            'I built these tools to test and run four gold futures strategies using market data from TradingView Desktop. My chart overlays mark entries and exits, highlight supply and demand zones and show the estimated probability of a price bounce at each zone.',
            'I can replay historical sessions or simulate trades as new prices arrive. When I enable broker execution, the engine checks account limits, places orders through TradingView’s connection to Tradovate and tracks fills to manage exits.',
            'I designed the engine to recover after a restart. It compares its saved order history with Tradovate’s orders and open positions before resuming, so it can manage existing trades without submitting the same order twice.',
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
        description: 'A shared directory of team software, access instructions and subscription costs.',
        story: [
            'I helped build Lenovo’s AirStack web app and Chrome extension on the original front-end team. Teams could group apps by department, share setup instructions and see what they spent on subscriptions.',
            'The Chrome extension let employees add apps to their directory and manage passwords while browsing. I later helped onboard engineers and investigate production issues with Rollbar and Loggly.',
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
        description: 'Hands-free hotel room entry and shared digital keys on iPhone.',
        story: [
            'I developed the yikes iOS app so guests could unlock their hotel room over Bluetooth Low Energy without taking out a key card. They could also share a digital key with another guest and see whether the invitation had been accepted.',
            'I used AES-128 encryption to protect key data. The companion yikes Staff App gave hotel employees a way to maintain the locks.',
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
        description: 'An iOS dashboard for installing hotel locks and tracking battery and firmware status.',
        story: [
            'I built the yikes Staff App to help hotel employees find locks that needed attention. The dashboard showed battery levels and pending firmware updates by room.',
            'Staff could install hardware, update lock firmware over the air, configure RFID access and review unlock activity. They could also use their own mobile keys to enter authorized rooms.',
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
        description: 'Course discussions, messages and notifications on iOS and Android.',
        story: [
            'I built CourseNetworking’s native iOS app and worked with the team on its first Android release. Students and instructors could switch between courses, publish posts and choose who could see them.',
            'The home feed brought discussions from different courses together. Students could follow replies through notifications and check course messages between classes.',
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
        description: 'A Google Glass app for requesting a home repair with a photo.',
        story: [
            'My team won first place at Angie’s List Hack Day with a Google Glass app for SnapFix. A homeowner could photograph a problem, choose a repair category and suggest an appointment date from Glass.',
            'The app sent the photo and contact information to SnapFix so the team could follow up and schedule the repair.',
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
        description: 'An iPad guide that helps children prepare for bandage changes and surgery.',
        story: [
            'I developed Burn Journey to show children what to expect during burn care. They could explore the operating room, meet the hospital staff and walk through a bandage change on an iPad.',
            'In one game, children turn over cards to match pictures of equipment they’ll see during treatment.',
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
        description: 'A physics-based iOS game about launching a panda as far as possible.',
        story: [
            'I built PandaToss with Cocos2d and Box2D. Players adjust the launch angle and try to beat their previous distance.',
            'The game tracks distance, height and speed as the panda flies and bounces through the level. Players can spend in-game currency on upgrades between attempts.',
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
        description: 'An Indianapolis food truck map with locations and serving times posted by vendors.',
        story: [
            'I built an iPhone app that connected Indianapolis food truck operators with nearby diners. Operators could check in at their current location or mark a future stop on a map and enter their serving hours.',
            'Diners could see nearby trucks, check the menu and plan when to visit. IndyFoodTrucks took second place at Appirio’s FeedTheHack hackathon.',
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
        description: 'A Chrome extension for saving and organizing excerpts from web pages.',
        story: [
            'My teammate and I built SmartClip so readers could save the part of a page they wanted to revisit. The Chrome extension captured selected text, images and links, along with the source URL.',
            'We used the SmartFile API to store clips in a web library where readers could tag and review them. We won the $10,000 grand prize at the 2013 SmartFile Platform Bake-Off.',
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
        description: 'Web and Android controls for a Raspberry Pi home automation system.',
        story: [
            'I connected a Django web app to a Raspberry Pi so homeowners could control lights, blinds and door alarms remotely. They could schedule changes and watch a live camera feed in the browser.',
            'The Android app let homeowners adjust lights and blinds, arm door and window alarms and receive push notifications through Google Cloud Messaging.',
        ],
        links: [['Android source', 'https://github.com/mannybatth/AutoPiAndroid']],
        gallery: [['auto-pi-1.png', 320, 97]],
    },
];
