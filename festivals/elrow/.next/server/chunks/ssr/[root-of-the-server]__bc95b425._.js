module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/react-dom [external] (react-dom, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react-dom", () => require("react-dom"));

module.exports = mod;
}),
"[externals]/@builder.io/react [external] (@builder.io/react, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@builder.io/react", () => require("@builder.io/react"));

module.exports = mod;
}),
"[project]/festivals/elrow/pages/[...page].tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// pages/[...page].tsx
__turbopack_context__.s([
    "default",
    ()=>Page,
    "getStaticPaths",
    ()=>getStaticPaths,
    "getStaticProps",
    ()=>getStaticProps
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$festivals$2f$elrow$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/festivals/elrow/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@builder.io/react [external] (@builder.io/react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$festivals$2f$elrow$2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/festivals/elrow/node_modules/next/head.js [ssr] (ecmascript)");
;
;
;
;
// Initialize Builder with environment variable
__TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$29$__["builder"].init(("TURBOPACK compile-time value", "d23fac9bfbb44a39949626340019ec06"));
const getStaticProps = async ({ params })=>{
    // Fetch the builder content for the given page
    const page = await __TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$29$__["builder"].get("page", {
        userAttributes: {
            urlPath: "/" + (params?.page?.join("/") || "")
        }
    }).toPromise();
    // Return the page content as props
    return {
        props: {
            page: page || null
        },
        // Revalidate the content every 5 seconds
        revalidate: 5
    };
};
async function getStaticPaths() {
    // Get a list of all pages in Builder
    const pages = await __TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$29$__["builder"].getAll("page", {
        // We only need the URL field
        fields: "data.url",
        options: {
            noTargeting: true
        }
    });
    // Generate the static paths for all pages in Builder
    return {
        paths: pages.map((page)=>`${page.data?.url}`).filter((url)=>url !== '/'),
        fallback: 'blocking'
    };
}
function Page({ page }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$festivals$2f$elrow$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const isPreviewing = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$29$__["useIsPreviewing"])();
    // If the page content is not available
    // and not in preview mode, show a fallback page
    if (!page && !isPreviewing) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            style: {
                padding: '2rem',
                textAlign: 'center'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                    children: "Welcome to Elrow Festival"
                }, void 0, false, {
                    fileName: "[project]/festivals/elrow/pages/[...page].tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    children: "No Builder.io content found for this page."
                }, void 0, false, {
                    fileName: "[project]/festivals/elrow/pages/[...page].tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    children: 'Please create a page in Builder.io with the model "page" and set the URL path.'
                }, void 0, false, {
                    fileName: "[project]/festivals/elrow/pages/[...page].tsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/festivals/elrow/pages/[...page].tsx",
            lineNumber: 62,
            columnNumber: 7
        }, this);
    }
    // If the page content is available, render
    // the BuilderComponent with the page content
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$festivals$2f$elrow$2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("title", {
                    children: page?.data?.title
                }, void 0, false, {
                    fileName: "[project]/festivals/elrow/pages/[...page].tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/festivals/elrow/pages/[...page].tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f40$builder$2e$io$2f$react__$5b$external$5d$__$2840$builder$2e$io$2f$react$2c$__cjs$29$__["BuilderComponent"], {
                model: "page",
                content: page || undefined
            }, void 0, false, {
                fileName: "[project]/festivals/elrow/pages/[...page].tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__bc95b425._.js.map