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
        description: 'A live pickup volleyball board showing open spots, active courts and who plays next.',
        role: 'Developer · React, TypeScript and Firebase',
        years: '2026',
        story: [
            'I built JoinVB.com for our weekly volleyball games. Players open a link on their phones, enter a name and tap an open spot. They can share a phone, and nobody needs to install an app or create an account.',
            'I designed the rotation so an incomplete team can keep its place without leaving a court idle. The first signup puts a team in line. When a game ends, the organizer assigns the next team with at least four players. Smaller teams keep their place as they fill up.',
            'The board supports 20 teams across six courts. I used Firebase Realtime Database to sync every phone and prevent two players from claiming the same spot.',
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
        description: 'A trading simulator for replaying the same gold chart with different strategies.',
        role: 'Developer · React, TypeScript and IndexedDB',
        years: '2026',
        story: [
            'I built TradeReps to practice trading gold without risking money. I can mark an entry, stop and target on a chart, reveal one candle at a time and replay the same session with a different plan.',
            'Replaying a chart lets me compare strategies, but it also means I know what happened next. I built the progress tracker to score first attempts separately so retries won’t inflate my results.',
            'The public demo runs in the browser. I used TradingView’s Lightweight Charts to display over 179,000 one-minute price bars across six timeframes and IndexedDB to save progress on the device.',
            'In the local version, an AI coach reviews each plan using only the market data visible when I made the decision. That lets it critique my reasoning without knowing how the trade turned out.',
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
        description: 'A team software directory with setup guides, password management and spending reports.',
        story: [
            'When someone joined a team, AirStack gave them one place to find the software they needed. They could open an app’s listing to read setup instructions, follow links to training material and see who else used it.',
            'As part of Lenovo’s original AirStack team, I helped build the web app and Chrome extension. Teams grouped tools by department and tracked subscription costs in the web app. The extension let employees add apps and manage passwords while browsing.',
            'I later helped new engineers learn the codebase and used Rollbar and Loggly to trace bugs reported by customers.',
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
        description: 'An iPhone room key that hotel guests could share with a travel companion.',
        story: [
            'I developed the yikes iOS app so guests could see their reservation, get a notification when their room was ready and unlock the door hands-free. The app communicated with the lock over Bluetooth Low Energy and protected key data with AES-128 encryption.',
            'Guests arriving at different times could share a room key from the app. The recipient could accept the invitation on their phone. The sender could see which invitations were still pending.',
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
        description: 'An iOS app for finding and updating hotel locks that need maintenance.',
        story: [
            'I built a property-wide dashboard that showed hotel staff how many locks needed attention. Staff could narrow the list to individual rooms, check battery levels and see which locks needed firmware updates.',
            'I used Swift and Core Bluetooth to handle over-the-air updates. The app tracked each transfer, then reconnected after the lock restarted to verify the update.',
            'Staff could also register new locks, configure RFID access, review unlock activity and use mobile keys for rooms they were authorized to enter.',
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
        description: 'Mobile course discussions where students choose who can see each post.',
        story: [
            'I built CourseNetworking’s native iOS app and worked with the team on its first Android release. A single feed brought together posts from a student’s courses, with notifications for replies and an inbox for messages.',
            'On iOS, I built a post editor that let students attach photos and YouTube videos and choose an audience before publishing. They could share a question with a specific class, post publicly or keep a note private.',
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
        description: 'Home repair requests by photo and voice on Google Glass.',
        story: [
            'My team won first place at Angie’s List Hack Day with a Google Glass app for SnapFix. We used the camera and voice input so homeowners could report a problem without typing on a phone.',
            'For example, a homeowner could photograph a leaking sink, select Plumbing and speak two possible appointment dates. The app sent the photo and contact details to SnapFix so the repair team could see the problem before calling to schedule a visit.',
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
        description: 'An interactive iPad tour of burn care for children preparing for treatment.',
        story: [
            'I developed Burn Journey to help children picture a bandage change or a trip to the operating room before it happened. They could explore illustrated hospital rooms and meet the people who would care for them.',
            'I turned parts of the visit into hands-on activities. Children could dress a clinician in gloves and a mask, decorate a breathing mask and practice placing a bandage on a character’s arm.',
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
        description: 'An iOS arcade game where players find the launch angle that sends a panda farthest.',
        story: [
            'I built PandaToss with Cocos2d and Box2D. Players aim by touch and try to beat their best distance by balancing the height of the first launch against the ground they cover with each bounce.',
            'I translated touch input into a launch angle and used the physics engine to simulate the flight and collisions. The game displays height, speed and distance during each run. Players can spend in-game currency on upgrades between attempts.',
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
        description: 'An Indianapolis food truck map that shows who’s serving when you plan to eat.',
        story: [
            'A truck parked downtown at lunch might be across town by dinner. I built an iPhone app that let diners pick a time and see which Indianapolis food trucks would be serving nearby.',
            'Operators marked each stop on a map and entered their serving hours. I stored those schedules in Parse and filtered the MapKit pins by the diner’s selected time. Tapping a pin opened the truck’s details and menu link.',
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
        description: 'A Chrome extension that saves selected text, images and links with their source.',
        story: [
            'My teammate and I built SmartClip for readers who wanted to save just part of a page. For example, someone reading a recipe could clip the ingredients and a photo, tag the clipping and keep a link back to the original recipe.',
            'We connected the Chrome extension to a web library through the SmartFile API. Readers could pick a clip from the list and see the saved content alongside it without reopening the original page.',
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
        description: 'Web and Android controls for lights, blinds and alarms connected to a Raspberry Pi.',
        story: [
            'I connected a Raspberry Pi to a Django web app so homeowners could operate lights, blinds and door alarms while away from home. They could set a schedule, make an immediate change or check a live camera feed in the browser.',
            'I built an Android companion app that loaded each device’s name and current state. Homeowners could see which lights were on, adjust the blinds or arm individual door and window alarms. I used Google Cloud Messaging for push notifications.',
        ],
        links: [['Android source', 'https://github.com/mannybatth/AutoPiAndroid']],
        gallery: [['auto-pi-1.png', 320, 97]],
    },
];
