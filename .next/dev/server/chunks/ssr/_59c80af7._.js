module.exports = [
"[project]/lib/routes.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/app/not-found.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NotFound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/routes.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function NotFound() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "text-9xl font-bold text-gray-200 dark:text-gray-700",
                    children: "404"
                }, void 0, false, {
                    fileName: "[project]/app/not-found.tsx",
                    lineNumber: 10,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-3xl font-bold text-gray-900 dark:text-white mt-4 mb-2",
                    children: "Page Not Found"
                }, void 0, false, {
                    fileName: "[project]/app/not-found.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-600 dark:text-gray-400 mb-8",
                    children: "The page you are looking for does not exist."
                }, void 0, false, {
                    fileName: "[project]/app/not-found.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-4 justify-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].home,
                            className: "px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors",
                            children: "Go Home"
                        }, void 0, false, {
                            fileName: "[project]/app/not-found.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].dashboard,
                            className: "px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium",
                            children: "Go to Dashboard"
                        }, void 0, false, {
                            fileName: "[project]/app/not-found.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/not-found.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/not-found.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/not-found.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_59c80af7._.js.map