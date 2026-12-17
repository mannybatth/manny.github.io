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
        description: 'A dashboard for teachers to monitor student screens and manage classroom devices.',
        story: [
            'I led the team that built the teacher portal for LanSchool Air, Lenovo’s cloud-based classroom management software. I continue to build features in Angular that let K–12 teachers view student screens and manage devices from a single dashboard.',
            'I co-developed On-Task Monitoring, which uses sentence similarity to compare student activity with the teacher’s learning objective. It alerts teachers when a student’s activity appears unrelated to the lesson. We also used a large language model to help teachers refine the wording of their objectives.',
            'I also managed integrations with Google Classroom, Clever, ClassLink, and Azure Active Directory for class rosters and sign-in.',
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
        description: 'Freight dispatch, driver updates, and billing for owner-operators and small fleets.',
        role: 'Lead engineer · Side project',
        years: '2025–2026',
        story: [
            'As lead engineer, I built CarrierNest from the ground up. It lets small trucking companies use a single shipment record for dispatch, delivery, and billing.',
            'When a dispatcher uploads a broker’s rate confirmation as a PDF, CarrierNest extracts the shipment details and creates a draft load. Dispatchers review the stops, dates, and rate before assigning the load. Drivers use the iOS or Android app to view assignments, update delivery status, and upload proof of delivery.',
            'I integrated GPS tracking and TruckX electronic logging devices. I also linked delivery documents, invoices, payments, and driver settlements to each load so the office could bill brokers and track outstanding balances.',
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
            'A team joins the queue as soon as its first player signs up. When a court opens, the organizer sends the next team with at least four players onto the court. Smaller teams keep their place in line while they wait for more players.',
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
            'I built TradeReps to practice trading gold without risking money. I set an entry price, a stop loss, and a profit target before seeing what happens next. I can then step through the session one minute at a time or reveal the outcome immediately.',
            'Replaying the same session lets me compare strategies. To keep hindsight from skewing my results, I designed the app to save every attempt but measure progress using only the first attempt at each exercise.',
            'The public demo runs in the browser and saves progress in IndexedDB. I used TradingView’s Lightweight Charts to show the same dataset of over 179,000 one-minute price bars at six intervals, from one minute to one day.',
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
        description: 'Automated gold futures trading with TradingView and Tradovate.',
        role: 'Developer · Node.js, Python and SQLite',
        years: '2026',
        story: [
            'I built these tools to test and run four gold futures strategies using market data from TradingView Desktop. I added chart overlays that mark entries and exits. They also highlight supply and demand zones and show the estimated probability of a price bounce at each zone.',
            'I can replay historical sessions or simulate trades as new prices arrive. When I enable automated trading, the engine checks account limits and sends orders through TradingView’s connection to Tradovate. It tracks partial fills so exit orders reflect the actual position size.',
            'After a restart, the engine compares its saved order history with the orders and open positions reported by Tradovate. This check helps it resume managing trades without placing duplicate orders.',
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
        description: 'A shared directory of team software, setup guides, and subscription costs.',
        story: [
            'AirStack gave new employees a place to find the apps their team used. Each listing could include setup instructions, training resources, and a list of colleagues who used the app.',
            'I helped build the web app and Chrome extension as a member of Lenovo’s original AirStack team. The web app let teams organize software by department and track subscription costs. The extension let employees add apps to the directory and manage passwords while browsing.',
            'I also helped new engineers learn the codebase and used Rollbar and Loggly to investigate bugs customers reported.',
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
            'Guests could send a digital key to a travel companion arriving later and see whether the invitation was pending or accepted.',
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
            'I built a dashboard that showed hotel staff which locks needed attention. It listed battery levels and pending firmware updates for each room.',
            'I used Swift and Core Bluetooth to deliver firmware updates wirelessly. The app tracked the transfer, waited for the lock to restart, and reconnected to verify the update.',
            'Staff could also register locks, configure RFID access, review unlock activity, and use their phones as staff keys.',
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
            'I built CourseNetworking’s native iOS app and helped the team release its first Android app. Students could follow discussions across all their courses in one feed, get notified about replies, and check their messages.',
            'I built an iOS post editor that let students attach photos and YouTube videos. Before publishing, they could choose to share a post with a class, make it public, or keep it private.',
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
            'Players aim by touch and experiment with launch angles to beat their best distance. The game tracks height, speed, and distance as the panda flies and bounces.',
            'I built PandaToss with Cocos2d and used Box2D to simulate flight and collisions. Between attempts, players can spend in-game currency on upgrades.',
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
            'Operators marked stops on a map and entered their serving hours. I stored the schedules in Parse and used MapKit to show only the stops that matched the diner’s chosen time. Diners could tap a pin for details and a link to the menu.',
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
            'We used the SmartFile API to connect the extension to a web library. Readers could select a clip from the list and see its contents in a preview pane.',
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
            'I also built an Android app that showed the current state of each device. Homeowners could switch lights on and off, adjust blinds, and arm individual door and window alarms. I used Google Cloud Messaging to deliver push notifications.',
        ],
        links: [['Android source', 'https://github.com/mannybatth/AutoPiAndroid']],
        gallery: [['auto-pi-1.png', 320, 97]],
    },
];
