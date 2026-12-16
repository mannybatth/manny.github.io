export const recentProjects = [
    {
        slug: 'carriernest',
        name: 'CarrierNest',
        description: 'Dispatch, driver apps and billing for small trucking fleets.',
        role: 'Lead engineer · Two-person side project',
        years: '2025–2026',
        story: [
            'I led engineering on a two-person team that built CarrierNest from the ground up. Our goal was to let independent truckers and small fleets enter shipment details once and use them from dispatch through payment.',
            'I built a tool that reads a broker’s PDF rate confirmation and creates a draft load. A dispatcher can check the stops, dates and rate, then assign the load to a driver. The driver can see the assignment, update its status and upload proof of delivery from the iOS or Android app.',
            'I integrated GPS tracking and TruckX electronic logging devices. I also tied invoices, payments and driver settlements to the original load, so the office could see what had been delivered, billed and paid.',
        ],
        website: 'https://carriernest.com/',
    },
    {
        slug: 'joinvb',
        name: 'JoinVB.com',
        website: 'https://joinvb.com/',
        description: 'Team signups and live court rotations for pickup volleyball.',
        role: 'Developer · React, TypeScript and Firebase',
        years: '2026',
        story: [
            'Our volleyball group uses JoinVB.com every week at open play. I built it so that when a game ends, everyone can see who’s up next and whether that team has enough players.',
            'Players open a link on their phones, choose a team and follow the rotation without installing an app or creating an account. The first player to join puts the team in line. If a court opens before the team has four players, the next ready team takes the court. The first team keeps its spot in line.',
            'Organizers can manage up to 20 teams across six courts. I used Firebase to keep the board in sync and prevent two players from claiming the same spot, even when they tap it at the same time.',
        ],
    },
    {
        slug: 'tradereps',
        name: 'TradeReps',
        description: 'Historical market replay with an AI coach for trading practice.',
        role: 'Developer · React, TypeScript and SQLite',
        years: '2026',
        story: [
            'I built TradeReps to practice trading gold without risking money or waiting for a particular market setup to happen again. It turns historical price data into exercises by hiding what happened next.',
            'I can choose to buy, sell or sit out, then play the session forward one step at a time. I can also return to the same starting point and try a different plan. The app saves both attempts and tracks first attempts separately so practice runs don’t inflate my progress.',
            'I wanted feedback on my reasoning even when a trade happened to work out. The AI coach sees only the chart data available when I made the decision. It reviews my entry, stop and targets, and the app checks its feedback against that data.',
        ],
    },
    {
        slug: 'tradingview-tools',
        name: 'TradingView Tools',
        description: 'Strategy testing and automated order execution for gold futures.',
        role: 'Developer · Node.js, Python and SQLite',
        years: '2026',
        story: [
            'I built these tools to test and run four gold futures strategies without having to watch every chart and place each order by hand. They connect TradingView market data to a strategy engine that evaluates signals and manages trades.',
            'I can replay historical sessions to see when a strategy would have acted, then run it against incoming market data in simulation. For broker execution, the engine checks account limits before placing orders and manages exits according to the strategy’s rules.',
            'One challenge was handling a restart while orders were still open. I built a persistent order history so the engine can check its records against the broker, resume managing existing orders and avoid acting on the same signal twice.',
        ],
    },
];
