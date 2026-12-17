export type Project = {
    slug: string;
    name: string;
    description: string;
    role?: string;
    years?: string;
    story: string[];
    links: [label: string, href: string][];
    gallery?: [filename: string, width: number, height: number, alt?: string, caption?: string][];
};

export const projects: Project[] = [
    {
        slug: 'lanschool',
        name: 'LanSchool',
        description: 'A dashboard for teachers to monitor student screens and manage classroom devices.',
        story: [
            'I led the team that built the teacher portal for LanSchool Air, Lenovo’s cloud-based classroom management software. I continue to build features in Angular that let K–12 teachers view student screens and manage devices from a single dashboard.',
            'I co-developed On-Task Monitoring to alert teachers when a student’s activity appears unrelated to the lesson. It uses sentence similarity to check how closely the activity matches the teacher’s goal for the class. We also used a large language model to help teachers write clearer learning objectives.',
            'I managed integrations with Google Classroom, Clever, ClassLink, and Azure Active Directory so schools could use their existing class rosters and sign-in systems.',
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
        description: 'Dispatch, delivery tracking, and billing for small trucking companies.',
        role: 'Lead engineer · Side project',
        years: '2025–2026',
        story: [
            'As lead engineer, I built CarrierNest from the ground up. It lets independent truckers and small fleets track a shipment from dispatch to payment.',
            'When a dispatcher uploads a broker’s rate confirmation PDF, CarrierNest fills in the stops, dates, and rate. The dispatcher checks those details and assigns a driver. Drivers use the iOS or Android app to see their assignments, update delivery status, and upload proof of delivery.',
            'I integrated GPS tracking and TruckX electronic logging devices. I linked delivery documents, invoices, and payments to each shipment so office staff could see which invoices were unpaid and how much they owed each driver.',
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
        description: 'Live team signups and court rotations for pickup volleyball.',
        role: 'Developer · React, TypeScript and Firebase',
        years: '2026',
        story: [
            'I built JoinVB.com for our weekly pickup volleyball games. Players follow a link, enter their name, and tap an open spot on a team. Several players can share one phone, and no one needs to install an app or create an account.',
            'A team gets its place in line as soon as the first player signs up. When a court opens, the organizer sends in the next team with at least four players. Smaller teams keep their place while they wait for more players.',
            'I used Firebase Realtime Database to keep the board in sync across phones and prevent two players from claiming the same spot. Organizers can manage up to 20 teams across six courts.',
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
        description: 'A trading simulator for testing different strategies against historical gold prices.',
        role: 'Developer · React, TypeScript and IndexedDB',
        years: '2026',
        story: [
            'I built TradeReps to practice trading gold without risking money. Before I see what happens next, I choose when to enter a trade, how much I’m willing to lose, and when to take a profit. I can then watch prices change one minute at a time or skip to the result.',
            'I can replay the same session to try another strategy. The app saves each replay but measures progress using only first attempts, before I know how prices will move.',
            'The public demo includes over 179,000 minutes of historical gold prices. I used TradingView’s Lightweight Charts to let traders switch between six timeframes, from one minute to one day. IndexedDB saves progress in the browser.',
            'I also built an AI coach for the local version. It reviews my plan using only the market data I could see when I made the decision.',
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
        description: 'A platform for testing gold trading strategies and automating futures orders.',
        role: 'Developer · Node.js, Python, and SQLite',
        years: '2026',
        story: [
            'I built TradingView Tools to see how gold trading strategies hold up when they run in real time. My dashboard compares four strategies over the same trading sessions and keeps historical backtests separate from real-time simulations. I can compare results after trading costs, see each strategy’s largest decline from a peak, and inspect individual trades.',
            'A local Model Context Protocol (MCP) server I wrote captures charts and market data from TradingView Desktop in the background. I also trained a machine learning model in Python to estimate the chance of a five-point bounce when gold first reaches a price range marked on the chart. Before retraining, I check those predictions against what happened next.',
            'For strategies that support automated trading, the software turns signals from spot gold (XAUUSD) into Gold (GC) or Micro Gold (MGC) futures orders. It checks account limits and sends orders through TradingView’s connection to Tradovate.',
            'If an order fills only partially, the software adjusts the exit order to match the contracts I hold. After a restart, it compares its SQLite order history with Tradovate’s records to avoid submitting duplicate orders.',
        ],
        gallery: [
            [
                'tradingview-tools-dashboard.png',
                1920,
                1359,
                'Strategy comparison table and cumulative results chart for four simulated strategies',
                'Strategy performance dashboard with sample data.',
            ],
            [
                'tradingview-tools-controls.png',
                768,
                1624,
                'AutoTrade panel with four strategies, contract settings, and a daily account limit',
                'The AutoTrade panel lets me choose which strategies to simulate and set contract sizes for broker orders. Demo settings shown.',
            ],
            [
                'tradingview-tools-2.png',
                2087,
                922,
                'Two spot-gold charts with a tooltip explaining a price bounce estimate',
                'The chart shows the model’s bounce estimate and which factors raised or lowered it.',
            ],
            [
                'tradingview-tools-broker.png',
                724,
                1034,
                'Custom order panel showing two sample fills for Micro Gold futures through Tradovate',
                'My order panel shows how a spot gold signal maps to Micro Gold futures orders through Tradovate. This example uses sample orders.',
            ],
            [
                'tradingview-tools-history.png',
                1920,
                1095,
                'Sample trade history with replay and simulation labels and an expanded trade',
                'Expanding a trade shows its entry, exit, and costs. This sample history includes both replays and simulations.',
            ],
            [
                'tradingview-tools-1.png',
                2087,
                874,
                'Historical gold replay with supply and demand zones on two timeframes',
                'I can replay the same market session on two timeframes to review when a signal appeared.',
            ],
            [
                'tradingview-tools-3.png',
                2087,
                962,
                'Simulated entry and exit signals on the one-minute chart',
                'These chart markers show simulated entries, exits, and skipped signals on spot gold.',
            ],
        ],
    },
    {
        slug: 'airstack',
        name: 'AirStack',
        description: 'A shared directory of team software, setup guides, and subscription costs.',
        story: [
            'AirStack gave new employees a place to find the apps their team used. Each listing could include setup instructions, training resources, and a list of colleagues who used the app.',
            'I helped build the web app and Chrome extension as a member of Lenovo’s original AirStack team. The web app let teams organize software by department and track subscription costs. The extension let employees add apps to the directory and manage passwords while browsing.',
            'I helped new engineers learn the codebase and used Rollbar and Loggly to investigate errors reported by customers.',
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
        description: 'Hands-free hotel room entry and digital key sharing on iPhone.',
        story: [
            'I developed the yikes iOS app so hotel guests could check their reservation, get a notification when their room was ready, and unlock the door hands-free. The app communicated with the lock over Bluetooth Low Energy and used AES-128 encryption to protect key data.',
            'Guests could send a digital key to someone arriving later and see whether that person had accepted it.',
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
        description: 'An iOS app for hotel staff to check battery levels and update electronic locks.',
        story: [
            'I built a dashboard that listed locks by room number so hotel staff could see which ones needed new batteries or software updates.',
            'I used Swift and Core Bluetooth to let staff update a lock’s firmware from an iPhone. After the lock restarted, the app reconnected to verify the update.',
            'Staff could also set up new locks and RFID key cards, see when doors were unlocked, and use their phones to unlock rooms.',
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
        description: 'Course discussions, private messages, and notifications on iOS and Android.',
        story: [
            'I developed CourseNetworking’s native iOS app and helped launch its first Android app. Students could follow discussions from all their courses in one place, get notified about replies, and check their messages.',
            'I built tools in the iOS app that let students create posts, attach photos and YouTube videos, and control who could see their content. Students could share posts with a specific class, make them public, or keep them private.',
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
        description: 'A Google Glass app for requesting home repairs with photos and voice commands.',
        story: [
            'My team won first place at Angie’s List Hack Day with a Google Glass app that let homeowners request repairs through SnapFix.',
            'A homeowner could photograph a leaking sink, select the plumbing category, and say which dates worked for a visit. The app sent the photo and the homeowner’s contact information to SnapFix so the repair team could assess the problem before calling to schedule an appointment.',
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
        description: 'An interactive iPad guide to help children prepare for burn treatment.',
        story: [
            'I developed Burn Journey to show children what to expect during a bandage change or a visit to the operating room. They could explore illustrated hospital rooms and learn about the people and equipment they would see during treatment.',
            'I turned parts of the visit into games. Children could put gloves and a mask on a cartoon doctor, decorate a breathing mask, and practice applying a bandage to a character’s arm.',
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
        description: 'A physics-based iOS game where players try to launch a panda as far as possible.',
        story: [
            'Players touch the screen to aim and try different angles to beat their best distance. The game displays height, speed, and distance during each run.',
            'I built PandaToss with Cocos2d and used Box2D to calculate how the panda moves through the air and bounces off the ground. Between attempts, players can spend in-game currency on upgrades.',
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
        description: 'An iPhone guide to Indianapolis food trucks, locations, and serving hours.',
        story: [
            'A food truck serving lunch downtown might be across town by dinner. I built an iPhone app that let diners choose a time and see which Indianapolis food trucks would be serving nearby.',
            'Food truck owners marked their stops on a map and entered their hours. I stored their schedules in Parse and used MapKit to show only the trucks serving at the time a diner chose. Diners could tap a pin for details and a link to the menu.',
            'IndyFoodTrucks took second place at Appirio’s FeedTheHack hackathon.',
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
        description: 'A Chrome extension for saving parts of a web page with a link to the original.',
        story: [
            'My teammate and I built SmartClip so readers could save selected text, images, and links from a web page. Someone reading a recipe, for example, could save the ingredients and a photo together, add a tag, and keep a link to the full recipe.',
            'We used the SmartFile API to save clips in a personal online library. Readers could select a clip and read it without reopening the original page.',
            'SmartClip won the $10,000 grand prize at the 2013 SmartFile Platform Bake-Off.',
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
        description: 'A Raspberry Pi home automation system with web and Android controls.',
        story: [
            'I connected a Django web app to a Raspberry Pi so homeowners could control lights, blinds, and door alarms remotely. They could make changes immediately, schedule them for later, or watch a live camera feed in the browser.',
            'I also built an Android app that showed which lights were on and which alarms were armed. From their phones, homeowners could control the lights, adjust the blinds, or arm individual door and window alarms. I used Google Cloud Messaging to send notifications.',
        ],
        links: [['Android source', 'https://github.com/mannybatth/AutoPiAndroid']],
        gallery: [['auto-pi-1.png', 320, 97]],
    },
];
