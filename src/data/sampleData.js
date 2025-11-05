export const kpiData = [
    {
        id: 1,
        title: "Product Revenue",
        value: "$8,800",
        change: "+3.1%",
        changeLabel: "vs last month",
        isPositive: true,
        icon: "💰",
        color: "blue"
    },
    {
        id: 2,
        title: "Total Sales",
        value: "224",
        change: "+20%(84)",
        changeLabel: "vs last month",
        isPositive: true,
        icon: "✓",
        color: "green"
    },
    {
        id: 3,
        title: "Total Deals",
        value: "3,612",
        change: "-15%(134)",
        changeLabel: "vs last month",
        isPositive: false,
        icon: "📊",
        color: "orange"
    },
    {
        id: 4,
        title: "Convo Rate",
        value: "67%",
        change: "-12%",
        changeLabel: "vs last month",
        isPositive: false,
        icon: "💬",
        color: "pink"
    }
];

export const leadSourcesData = [
    { name: "Website", value: 1445, color: "#3B82F6" },
    { name: "Paid Ads", value: 903, color: "#8B5CF6" },
    { name: "Emails", value: 722, color: "#10B981" },
    { name: "Referral", value: 451, color: "#06B6D4" }
];

export const revenueFlowData = [
    { month: "Jan", revenue: 42000 },
    { month: "Feb", revenue: 38000 },
    { month: "Mar", revenue: 51500 },
    { month: "Apr", revenue: 45000 },
    { month: "May", revenue: 48000 },
    { month: "Jun", revenue: 28712 }
];

export const companyLeadsData = [
    {
        id: 1,
        name: "Loom",
        logo: "🎥",
        description: "Video messaging tool that helps use...",
        domain: "loom.com",
        location: "San Francisco, 140 2nd Street, 3rd Floor, U...",
        avatar: "👤"
    },
    {
        id: 2,
        name: "Notion",
        logo: "📝",
        description: "All-in-one workspace that combines...",
        domain: "notion.so",
        location: "San Francisco, 2300 Harrison Street, Unite...",
        avatar: "👤"
    },
    {
        id: 3,
        name: "Slack",
        logo: "💬",
        description: "Team communication platform that...",
        domain: "slack.com",
        location: "San Francisco, 500 Howard Street, United...",
        avatar: "👤"
    },
    {
        id: 4,
        name: "Canva",
        logo: "🎨",
        description: "Graphic design tool that enables use...",
        domain: "canva.com",
        location: "Sydney, 110 Kippax Street, Australia, and ha...",
        avatar: "👤"
    }
];

export const navigationItems = {
    prospect: [
        { name: "Dashboard", icon: "📊", active: true },
        { name: "People", icon: "👥", active: false },
        { name: "Company", icon: "🏢", active: false },
        { name: "List", icon: "📋", active: false },
        { name: "Data Enrichment", icon: "💎", active: false }
    ],
    engage: [
        { name: "Sequence", icon: "🔄", active: false },
        { name: "Emails", icon: "📧", active: false },
        { name: "Calls", icon: "📞", active: false }
    ],
    winClose: [
        { name: "Meetings", icon: "📅", active: false },
        { name: "Conversations", icon: "💬", active: false },
        { name: "Deals", icon: "💼", active: false }
    ],
    tools: [
        { name: "Workflow", icon: "⚙️", active: false },
        { name: "Analytics", icon: "📈", active: false }
    ]
};