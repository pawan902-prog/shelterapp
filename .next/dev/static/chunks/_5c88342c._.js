(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/routes.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Routes configuration - centralized route definitions
__turbopack_context__.s([
    "navigationItems",
    ()=>navigationItems,
    "routes",
    ()=>routes
]);
const routes = {
    // Public routes
    login: '/login',
    home: '/',
    // Protected routes
    dashboard: '/dashboard',
    shelters: '/shelters',
    employees: '/employees',
    clients: '/clients',
    roomsBeds: '/rooms-beds',
    checkIn: '/check-in',
    checkOut: '/check-out',
    clientList: '/client-list',
    mealsRoster: '/meals-roster',
    mealsTracking: '/meals-tracking',
    mealsReport: '/meals-report',
    workOrders: '/work-orders',
    complianceList: '/compliance-list',
    announcements: '/announcements',
    machines: '/machines',
    stockManagement: '/stock-management',
    occupancyReport: '/reports/occupancy'
};
const navigationItems = [
    {
        label: 'Dashboard',
        path: routes.dashboard,
        icon: 'grid'
    },
    {
        label: 'Shelters',
        path: routes.shelters,
        icon: 'building'
    },
    {
        label: 'Employees',
        path: routes.employees,
        icon: 'users'
    },
    {
        label: 'Clients',
        path: routes.clients,
        icon: 'user-check'
    },
    {
        label: 'Rooms & Beds',
        path: routes.roomsBeds,
        icon: 'bed'
    },
    {
        label: 'Clock-In/Out',
        path: '#',
        icon: 'clipboard-check',
        children: [
            {
                label: 'Clock-In',
                path: routes.checkIn,
                icon: 'log-in'
            },
            {
                label: 'Clock-Out',
                path: routes.checkOut,
                icon: 'log-out'
            },
            {
                label: 'Client List',
                path: routes.clientList,
                icon: 'list'
            }
        ]
    },
    {
        label: 'Meals',
        path: '#',
        icon: 'utensils',
        children: [
            {
                label: 'Meals Roster',
                path: routes.mealsRoster,
                icon: 'calendar'
            },
            {
                label: 'Meals Tracking',
                path: routes.mealsTracking,
                icon: 'activity'
            },
            {
                label: 'Meals Report',
                path: routes.mealsReport,
                icon: 'file-text'
            }
        ]
    },
    {
        label: 'Work Orders',
        path: routes.workOrders,
        icon: 'wrench'
    },
    {
        label: 'Complaint List',
        path: routes.complianceList,
        icon: 'shield-check'
    },
    {
        label: 'Machines',
        path: routes.machines,
        icon: 'cpu'
    },
    {
        label: 'Stock Management',
        path: routes.stockManagement,
        icon: 'package'
    },
    {
        label: 'Announcements',
        path: routes.announcements,
        icon: 'megaphone'
    },
    {
        label: 'Reports',
        path: '#',
        icon: 'bar-chart',
        children: [
            {
                label: 'Occupancy Report',
                path: routes.occupancyReport,
                icon: 'file-bar-chart'
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/login/layout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LoginLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/routes.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function LoginLayout({ children }) {
    _s();
    const { isAuthenticated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const hasRedirected = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LoginLayout.useEffect": ()=>{
            if (hasRedirected.current) return;
            if (isAuthenticated) {
                hasRedirected.current = true;
                router.replace(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].dashboard);
            }
        }
    }["LoginLayout.useEffect"], [
        isAuthenticated,
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false);
}
_s(LoginLayout, "VQfpgiAS+qmMC/C2WHWEgGL0RAY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = LoginLayout;
var _c;
__turbopack_context__.k.register(_c, "LoginLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_5c88342c._.js.map