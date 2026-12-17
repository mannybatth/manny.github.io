export type Project = {
    slug: string;
    name: string;
    description: string;
    role?: string;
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
            'I led the team that built LanSchool Air’s teacher portal at Lenovo. K–12 teachers use it to see student screens and manage classroom devices from one place.',
            'I co-developed On-Task Monitoring (OTM), which alerts teachers when a student’s activity appears unrelated to the lesson. I used Amazon SageMaker to train the custom embedding model that powers OTM.',
            'I also integrated a large language model to help teachers turn broad lesson goals into clear learning objectives.',
            'I managed integrations with Google Classroom, Clever, ClassLink, and Azure Active Directory so schools could keep using their existing class rosters and sign-in systems.',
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
        slug: 'dev-detective',
        name: 'Dev Detective',
        description: 'An AI morning briefing for macOS that prioritizes email and GitHub activity.',
        role: 'Developer · Hackathon project',
        story: [
            'As part of Lenovo’s company-wide hackathon, we built Dev Detective to help developers see who’s waiting on them and decide what to tackle first each morning.',
            'When you first unlock your Mac for the day, Dev Detective reviews the past 48 hours of Apple Mail and GitHub activity. It ranks urgent requests, pending code reviews, and failed builds, then explains why each one matters. By default, the AI runs on your Mac.',
            'In the sample briefing, a code review tops the list because a teammate needs approval by 10 a.m. to ship a fix. You can read the email alongside the briefing or open the pull request on GitHub. The Mac menu bar lets you refresh the briefing anytime.',
        ],
        links: [['View full sample briefing', '/images/projects/dev-detective-sample.png']],
        gallery: [
            [
                'dev-detective-1.png',
                860,
                756,
                'Dev Detective on macOS showing a code review due by 10 a.m. and a failed mobile build',
                'A sample morning briefing in Dev Detective for macOS.',
            ],
            [
                'dev-detective-2.png',
                1040,
                756,
                'An email preview open over the Dev Detective briefing on a Mac',
                'The original review request opens in a separate window, keeping the briefing in view. Sample data.',
            ],
            [
                'dev-detective-3.png',
                620,
                376,
                'Dev Detective menu with Run debrief now selected',
                'The hackathon demo shows how to start a new briefing from the Mac menu bar.',
            ],
            [
                'dev-detective-4.png',
                440,
                82,
                'Dev Detective notification on macOS reading “Your developer debrief is ready”',
                'Clicking the macOS notification opens the briefing. The alert itself shows no email or GitHub details.',
            ],
        ],
    },
    {
        slug: 'carriernest',
        name: 'CarrierNest',
        description: 'Dispatch, delivery tracking, and billing for small trucking companies.',
        role: 'Lead engineer · Side project',
        story: [
            'As lead engineer, I built CarrierNest from the ground up so independent truckers and small fleets could manage a shipment from dispatch through payment.',
            'I automated the paperwork that starts each job. Dispatchers could review the stops, dates, and rate from a broker’s PDF and assign a driver without retyping the details.',
            'Drivers used the iOS and Android apps to receive assignments and upload proof of delivery. Office staff could track deliveries, see which invoices were unpaid, and check how much they owed each driver.',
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
        story: [
            'I built JoinVB.com for our weekly pickup volleyball games. Players join a team from their phones and can see when they’re up without installing an app or creating an account.',
            'Organizers can manage up to 20 teams across six courts. When a court opens, they can send the next team that’s ready to play while smaller teams keep their place in line.',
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
        description: 'A gold trading simulator that lets you practice making decisions without hindsight.',
        role: 'Developer · React and TypeScript',
        story: [
            'It’s easy to spot a good trade when you can see the whole chart. I built TradeReps to get better at making that decision in the moment.',
            'The simulator draws on over 179,000 minutes of historical gold prices. It hides future price movements so I have to plan each trade as if the market were live. I decide when to enter, how much to risk, and where to take profits. Then I replay the session one candle at a time to see how my plan plays out.',
            'To track my progress, I can compare my last 20 trades with the 20 before them. If I repeat an exercise, only my original result counts toward that comparison.',
            'A winning trade can hide a bad decision. That’s why I built an AI coach for the local version of TradeReps. After each replay, I can ask it to review my decisions using the chart as it looked when I planned the trade. It marks key price levels, explains what I did well and what I may have missed, and gives me one thing to practice next.',
        ],
        gallery: [
            ['tradereps-1.png', 1440, 990, 'Practice plan with entry, stop and two targets marked on the chart'],
            ['tradereps-2.png', 1440, 990, 'Candle replay with the practice orders in place'],
            [
                'tradereps-3.png',
                1440,
                930,
                'AI review of entry timing, stop placement, and profit targets, followed by a practice exercise',
                'The coach spotted a price where gold had bounced earlier. It asked me to mark that price on the chart and compare it with my planned exits.',
            ],
        ],
    },
    {
        slug: 'tradingview-tools',
        name: 'TradingView Tools',
        links: [
            ['TradingView Desktop', 'https://www.tradingview.com/desktop/'],
            ['Tradovate', 'https://www.tradovate.com/'],
            ['Polymarket US', 'https://polymarket.us/'],
            ['Related project · TradeReps', '/projects/tradereps'],
        ],
        description: 'Real-time signals, strategy testing and automated trading for gold and Bitcoin.',
        role: 'Developer · Node.js and Python',
        story: [
            'I built a platform that lets me test trading strategies, replay market conditions, and automate trades directly from TradingView Desktop.',
            'My simulator runs four gold strategies side by side on the same live market data. I can compare when each would buy or sell without placing real orders. I also integrated Tradovate so two of those strategies can automatically open and close gold futures positions.',
            'I trained a machine learning model to predict whether Bitcoin will finish a 15-minute interval above or below its opening price. I can review the predictions alongside actual prices on the chart. I also connected the platform to Polymarket US for simulated and automated trading.',
            'I built a replay tool to check whether simulated trades were realistic. It shows the prices and quantities available at the time of each decision, so I can tell whether an order could have gone through at the expected price.',
        ],
        gallery: [
            [
                'tradingview-tools-gold.png',
                1431,
                911,
                'One-minute gold chart with buy and sell markers, a countdown and the AutoTrade toolbar',
                'I can follow buy and sell signals on the gold chart as the market moves.',
            ],
            [
                'tradingview-tools-strategies.png',
                752,
                1020,
                'AutoTrade controls for Checkpoint Breakout, Combined Baseline, Vector / Sol and Cloud',
                'I can test all four strategies together and choose which ones can place real orders. Sample settings shown.',
            ],
            [
                'tradingview-tools-bitcoin.png',
                826,
                965,
                'One-minute Bitcoin chart with gray and colored arrows at six and twelve minutes',
                'The chart lets me compare Bitcoin price predictions with what happened next.',
            ],
            [
                'tradingview-tools-paper.png',
                882,
                1161,
                'Bitcoin paper trading panel previewing a limit order and two exit prices',
                'I can preview a Polymarket US trade before placing an order. This example uses sample prices and a simulated balance.',
            ],
            [
                'tradingview-tools-alerts.png',
                752,
                806,
                'Sound settings for Bitcoin and gold predictions, trading signals and order updates',
                'Audio alerts let me follow gold and Bitcoin signals while I’m watching another chart. Sample settings shown.',
            ],
        ],
    },
    {
        slug: 'airstack',
        name: 'AirStack',
        description: 'A shared directory of team software, setup guides, and subscription costs.',
        story: [
            'I helped build AirStack’s web app and Chrome extension as part of the original team at Lenovo. We gave new employees a directory of the software their team used, with setup guides and colleagues they could ask for help.',
            'Teams could track subscriptions and costs by department. Employees could add apps to the directory and manage passwords as they browsed.',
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
        slug: 'yikes-single-path',
        name: 'Single Path IoT Architecture',
        description: 'How yikes cut hotel lock installation costs by 40% using guests’ phones.',
        role: 'Software Engineer · yikes',
        story: [
            'When a hotel installed the yikes keyless entry system, it needed two extra pieces of hardware to connect the door locks to the cloud. I helped develop Single Path so the phones guests already used as room keys could handle that connection.',
            'The yikes app securely relayed data between the locks and our cloud service on AWS. Hotels no longer had to install either component, which cut total installation costs by 40%.',
        ],
        links: [
            ['yikes Guest App', '/projects/yikes-guest'],
            ['yikes Staff App', '/projects/yikes-staff'],
        ],
        gallery: [
            [
                'yikes-single-path-diagram.svg',
                1200,
                640,
                'diagram of a guest’s phone connecting a hotel room lock to the yikes cloud service',
                'The guest’s phone could relay lock status reports to the cloud and carry software updates back to the lock.',
            ],
        ],
    },
    {
        slug: 'yikes-guest',
        name: 'yikes Guest App',
        description: 'Hands-free hotel room entry and digital key sharing on iPhone.',
        story: [
            'I built the yikes iPhone app so hotel guests could check their reservation, get notified when their room was ready, and unlock the door without taking out their phone.',
            'Guests could also share a digital room key with someone arriving later and see when they accepted it.',
        ],
        links: [
            ['iOS source', 'https://github.com/mannybatth/GuestApp'],
            [
                'App Store (archive)',
                'https://web.archive.org/web/20190808100210/https://apps.apple.com/us/app/yikes/id537680360',
            ],
            ['yikes Staff App', '/projects/yikes-staff'],
            ['Single Path IoT Architecture', '/projects/yikes-single-path'],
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
            'I built an iPhone app that showed hotel staff which locks across the property needed new batteries or software updates. Staff could update locks directly from their phones.',
            'Staff could also set up new locks and key cards, unlock rooms, and check when each door was last unlocked.',
        ],
        links: [
            ['iOS source', 'https://github.com/mannybatth/StaffApp'],
            ['yikes Guest App', '/projects/yikes-guest'],
            ['Single Path IoT Architecture', '/projects/yikes-single-path'],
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
            'I built CourseNetworking’s native iOS app and helped launch its first Android app. Students could follow discussions across all their courses, get notified about replies, and read private messages.',
            'On iOS, I made it possible to share questions, photos, and YouTube videos with a class or a wider audience. Students could also keep notes private.',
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
            'A homeowner could photograph a leaking sink and describe their availability by voice. The repair team could see the problem before calling to schedule a visit.',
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
            'I built PandaToss, an iOS game that challenges players to launch a panda as far as possible. Players can experiment with launch angles and spend in-game currency on upgrades.',
            'Players can follow the panda’s speed, height, and distance during each flight and try to beat their best score.',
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
            'Owners could publish their stops and serving hours. Diners could check menus and plan a visit before heading out.',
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
            'My teammate and I built a Chrome extension that lets readers save just the parts of a web page they want to keep. Someone reading a recipe could save the ingredients and a photo together, then return to the full recipe later.',
            'SmartClip won the $10,000 grand prize at the SmartFile Platform Bake-Off.',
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
        description: 'Remote home monitoring and automation on the web and Android.',
        story: [
            'I built AutoPi so homeowners could check on their homes and control lights, blinds, and alarms while they were away.',
            'The web app let them schedule changes and watch a live camera feed. With the Android app, they could check which lights were on, arm individual doors and windows, and receive alerts.',
        ],
        links: [['Android source', 'https://github.com/mannybatth/AutoPiAndroid']],
        gallery: [['auto-pi-1.png', 320, 97]],
    },
];
