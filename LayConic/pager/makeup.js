/* =========================================
   LAYCONIC — MAKEUP EDIT
========================================= */

// ELEMENTS

const html = document.getElementById("html") || document.documentElement;

const productSection = document.getElementById("productSection");
const undertoneSection = document.getElementById("undertoneSection");
const shadesSection = document.getElementById("shadesSection");

const productCards = document.querySelectorAll(".product-card");
const undertoneCards = document.querySelectorAll(".undertone-card");

const backToProducts = document.getElementById("backToProducts");
const backToUndertones = document.getElementById("backToUndertones");

const shadesGrid = document.getElementById("shadesGrid");

// STATE

let currentLanguage = localStorage.getItem("siteLang") || "ar";
if (!["ar", "en"].includes(currentLanguage)) {
    currentLanguage = "ar";
}

let selectedProduct = null;
let selectedUndertone = null;

// =========================================
// DIRECT IMAGE LINKS
// =========================================

const nyxFoundationImage =
    "https://www.nyxcosmetics.com/dw/image/v2/AANG_PRD/on/demandware.static/-/Sites-cpd-nyxusa-master-catalog/default/dw5df17490/ProductImages/2018/Face/Cant_Stop_Wont_Stop_Full_Coverage_Foundation/800897157289_cantstopwontstopfullcoveragefoundation_beige_main.jpg?q=70&sfrm=jpg&sh=340&sm=cut&sw=340";

const nyxConcealerImage =
    "https://www.nordicfeel.com/storage/F5ECE1A703F8314038A9526C034605267CA7492A1E85D3057A853C8458C9070B/94bf65c623424fde954b8b1632ff4155/jpg/media/69d8851eb0594bc49e533cdb6e245391/X-77100.jpg?fit=bounds&height=1120&quality=75&width=1120";

// =========================================
// TRANSLATIONS
// =========================================

const translations = {

    ar: {
        eyebrow: "THE BEAUTY EDIT",
        pageTitle: "اختاري جمالك",
        pageSubtitle: "اكتشفي درجات المكياج التي تنسجم مع أندرتون بشرتك.",

        productHeading: "اختاري المنتج",
        productDescription: "ابدئي باختيار نوع المنتج الذي تبحثين عنه.",

        foundationTitle: "فاونديشن",
        foundationText: "اكتشفي الفاونديشن المناسب لبشرتك.",
        foundationCategory: "مكياج البشرة",
        foundationExplore: "اكتشفي المجموعة ↗",

        concealerTitle: "كونسيلر",
        concealerText: "اختاري الكونسيلر الأقرب للون بشرتك.",
        concealerCategory: "إطلالة البشرة",
        concealerExplore: "اكتشفي المجموعة ↗",

        undertoneHeading: "اختاري الأندرتون",
        undertoneDescription: "اختاري الأندرتون الخاص ببشرتك لعرض الدرجات المناسبة.",

        coolName: "بارد",
        warmName: "دافئ",
        neutralName: "محايد",
        oliveName: "زيتوني",

        backProductsText: "العودة للمنتجات",
        backUndertonesText: "العودة للأندرتونات",

        shadeEyebrow: "YOUR SHADE SELECTION",
        shadesTitle: "الدرجات المناسبة لك",
        shadesDescription: "هذه مجموعة من الدرجات المقترحة حسب الأندرتون المختار.",

        shadeNote: "الدرجات المعروضة أمثلة توضيحية. يُفضّل تجربة المنتج على البشرة قبل الشراء.",

        footerText: "THE BEAUTY EDIT — FIND YOUR PERFECT SHADE",

        home: "الرئيسية",
        test: "اختبار الأندرتون",
        porosity: "مسامية الشعر",
        colors: "لوحة الألوان",
        hair: "ألوان الشعر",
        makeup: "المكياج",

        productNameFoundation: "Foundation",
        productNameConcealer: "Concealer",

        undertones: {
            Cool: "بارد",
            Warm: "دافئ",
            Neutral: "محايد",
            Olive: "زيتوني"
        },

        shadeWord: "الدرجة",
        currency: "ريال"
    },

    en: {
        eyebrow: "THE BEAUTY EDIT",
        pageTitle: "Find Your Perfect Shade",
        pageSubtitle: "Discover makeup shades that complement your skin undertone.",

        productHeading: "Choose Your Product",
        productDescription: "Select the product you would like to explore.",

        foundationTitle: "Foundation",
        foundationText: "Discover a foundation shade that complements your skin.",
        foundationCategory: "BASE MAKEUP",
        foundationExplore: "EXPLORE COLLECTION ↗",

        concealerTitle: "Concealer",
        concealerText: "Find a concealer shade that suits your complexion.",
        concealerCategory: "COMPLEXION",
        concealerExplore: "EXPLORE COLLECTION ↗",

        undertoneHeading: "Choose Your Undertone",
        undertoneDescription: "Select your undertone to explore the suggested shades.",

        coolName: "Cool",
        warmName: "Warm",
        neutralName: "Neutral",
        oliveName: "Olive",

        backProductsText: "Back to Products",
        backUndertonesText: "Back to Undertones",

        shadeEyebrow: "YOUR SHADE SELECTION",
        shadesTitle: "Your Suggested Shades",
        shadesDescription: "Explore shades suggested for your selected undertone.",

        shadeNote: "These shades are illustrative examples. Always test a product on your skin before purchasing.",

        footerText: "THE BEAUTY EDIT — FIND YOUR PERFECT SHADE",

        home: "Home",
        test: "Find Your Undertone",
        porosity: "Hair Porosity",
        colors: "Color Palette",
        hair: "Hair Colors",
        makeup: "Makeup",

        productNameFoundation: "Foundation",
        productNameConcealer: "Concealer",

        undertones: {
            Cool: "Cool",
            Warm: "Warm",
            Neutral: "Neutral",
            Olive: "Olive"
        },

        shadeWord: "Shade",
        currency: "SAR"
    }

};

// =========================================
// PRODUCTS AND SHADE DATA
// =========================================

const products = {

    foundation: {
        shades: {

            Cool: [
                {
                    name: "1",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw76acd4e2/Y0000149/Y0000149_E000001126_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "2",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw8cc8cb6b/Y0000149/Y0000149_E000001105_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "3",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwff4ccbae/Y0000149/Y0000149_E000001157_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "LA SERENA",
                    description: "™Light Reflecting",
                    image: "https://www.narscosmetics.sa/dw/image/v2/BFZH_PRD/on/demandware.static/-/Sites-nars-master-catalog/default/dw6115e595/Light%20Reflecting%20Foundation/NEW%20IMAGES%2026TH%20MARCH/NEW%20SHADES/999NAC0000141_LRF_LaSerena.jpg?sw=800&sh=800",
                    price: 291
                },
                {
                    name: "PORTO",
                    description: "™Light Reflecting",
                    image: "https://www.narscosmetics.sa/dw/image/v2/BFZH_PRD/on/demandware.static/-/Sites-nars-master-catalog/default/dw48901ee7/Light%20Reflecting%20Foundation/NEW%20IMAGES%2026TH%20MARCH/NEW%20SHADES/PORTO/NARS_SP25_LRFShadeExtension_PDPCrop_Soldier_M2.25_Lanai_GLBL_2000x2000.jpg%20copy.jpg?sw=800&sh=800",
                    price: 291
                }
            ],

            Warm: [
                {
                    name: "1",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw45fac54e/Y0000149/Y0000149_E000001129_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "2.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw1e2a29bc/Y0000149/Y0000149_E000001127_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "2",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw2a8d40b2/Y0000149/Y0000149_E000001128_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "3",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw04e7478f/Y0000149/Y0000149_E000001113_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "4.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw20752cd2/Y0000149/Y0000149_E000001159_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "4",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw06fa0a0b/Y0000149/Y0000149_E000001122_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc0698d93/Y0000149/Y0000149_E000001161_E01_selectorPanelMobile.png",
                    price: 320
                },
                {
                    name: "Latte",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                },
                {
                    name: "Capuccino",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                },
                {
                    name: "Macchiato",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                },
                {
                    name: "Honey Glazed",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/149990fb-1715-4464-ae17-9baeee94f578.png",
                    price: 59.98
                },
                {
                    name: "Creme Brulee",
                    description: "LOCA foundation",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/781185fa-5b52-4edc-ac26-a50831635ae8.png",
                    price: 59.98
                },
                {
                    name: "Cacoa",
                    description: "LOCA foundation",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/e04db4bd-80ee-4a68-9100-da7499728510.png",
                    price: 59.98
                }
            ],

            Neutral: [
                {
                    name: "0.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwf5fa8c5d/Y0000149/Y0000149_E000001117_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "1.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc49e3fa5/Y0000149/Y0000149_E000001125_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "1",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw63092661/Y0000149/Y0000149_E000001098_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "2.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwae59546c/Y0000149/Y0000149_E000001135_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "2",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw5704ca4f/Y0000149/Y0000149_E000001130_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "3.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwb2e73f20/Y0000149/Y0000149_E000001116_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "3",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwf93f7263/Y0000149/Y0000149_E000001121_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "4.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwd0adf6f7/Y0000149/Y0000149_E000001110_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "4",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw07e96c09/Y0000149/Y0000149_E000001118_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw42430b96/Y0000149/Y0000149_E000001114_E01_selectorPanelMobile.png",
                    price: 320
                },
                {
                    name: "6.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw9849b0d6/Y0000149/Y0000149_E000001141_E01_selectorPanelMobile.png",
                    price: 320
                },
                {
                    name: "6",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwdc5c95f1/Y0000149/Y0000149_E000001156_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "7.5",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwcc314dc0/Y0000149/Y0000149_E000001152_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "7",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw9d863645/Y0000149/Y0000149_E000001154_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "8",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc2dd052d/Y0000149/Y0000149_E000001153_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "9",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw7c9df43e/Y0000149/Y0000149_E000001155_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "Mocha",
                    description: "LOCA foundation",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/0545e539-f841-4464-b58d-1fcccca02c36.png",
                    price: 59.98
                },
                {
                    name: "Espresso",
                    description: "LOCA foundation",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                }
            ],

            Olive: [
                {
                    name: "2",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw6d8314a8/Y0000149/Y0000149_E000001131_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "3",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw21fcd4c7/Y0000149/Y0000149_E000001115_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    name: "4",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc415250b/Y0000149/Y0000149_E000001109_E01_selectorPanelMobile.jpg",
                    price: 320
                }
            ]

        }
    },

    concealer: {
        shades: {

            Cool: [
                {
                    
                    name: "0.7C",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_0.7_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    name: "1.5C",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_1.5_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "2.5C",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_2.5_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "2.6C",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_2.6_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    name: "3.6C",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_3.6_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "5.3C",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_5.3_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "8.5C",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_8.5_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
               
                   {
                    name: "12",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/12.1.jpg?v=1788341403&width=1024",
                    price: 170
                },
                   {
                    name: "18",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/18.1.jpg?v=1788341712&width=1024",
                    price: 170
                },
                                                                                                  {
                    name: "001",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-01-cool-ivory-041554580631-primary.jpg?rev=56a0d79225c64eb4a9c6d741ddad2869&cx=0.47&cy=0.36&cw=1064&ch=1064&hash=FDD45454A25FFF56485C13C48ADA13E0",
                    price: 42
                },
                                                                                                  {
                    name: "010",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-10-fair-041554247701-primary.jpg?rev=7231733ed2fd4496b5a3ec4f502f1cca&cx=0&cy=0&cw=1064&ch=1064&hash=62E87156F74C9085A151BF9DA237BC69",
                    price: 42
                },
                                                                                                  {
                    name: "035",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-35-deep-041554247749-primary.jpg?rev=4555ffdbc3c64886b24c2ccb71baae84&cx=0.49&cy=0.41&cw=1064&ch=1064&hash=FECC87A61AE579549AAB7299F630F529",
                    price: 42
                },
                                                                                                  {
                    name: "050",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-50-cafe-041554247756-primary.jpg?rev=dd9d4e171526442ea612d8813a6be8e7&cx=0.48&cy=0.4&cw=1064&ch=1064&hash=9AE33E64670A9BF12EFEB8B7AE12C2DF",
                    price: 42
                },
                                                                                                  {
                    name: "055",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-55-hazelnut-041554550498-primary.jpg?rev=60ca8140466c42d1a88b706e19f4eff7&cx=0&cy=0&cw=1064&ch=1064&hash=832E79F55230B5B2295F4C4597051FF3",
                    price: 42
                },
                                                                                                  {
                    name: "065",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-65-coffee-041554581508-primary.jpg?rev=ca35eb485fb64b73b4609a357b29999e&cx=0&cy=0&cw=1064&ch=1064&hash=43C9BEAFC591EC48194CCD3E56685D4A",
                    price: 42
                },
                                                               {
                    name: "Deep Caramel",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84839_Open_A_R.png?v=1776967310&width=900&height=900&crop=center",
                    price: 40
                },
                                                               {
                    name: "Deep Cinnamon",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84840_Open_A_R.png?v=1776967304&width=900&height=900&crop=center",
                    price: 40
                },
                                                               {
                    name: "Fair Rose",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84820_Open_A_R.png?v=1776967306&width=900&height=900&crop=center",
                    price: 40
                },
                                                               {
                    name: "Light Peach",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84825_Open_A_R.png?v=1776967307&width=900&height=900&crop=center",
                    price: 40
                },
                                                               {
                    name: "Medium Peach",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84827_Open_A_R.png?v=1776967318&width=900&height=900&crop=center",
                    price: 40
                },
                                                               {
                    name: "Rich Ebony",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84844_Open_A_R.png?v=1776967304&width=900&height=900&crop=center",
                    price: 40
                },
                                                               {
                    name: "Tan Walnut",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84834_Open_A_R.png?v=1776967315&width=900&height=900&crop=center",
                    price: 40
                },
            ],

            Warm: [
                {
                    name: "02W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_02_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    name: "03W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_03_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "3.5W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_3.5_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "05W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_05_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "6.8W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_6.8_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "7.5W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_7.5_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "8.2W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_8.2_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "10W",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_10_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                   {
                    name: "20",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/20.1.jpg?v=1788341712&width=1024",
                    price: 170
                },
                     {
                    name: "24",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/24.1_1.jpg?v=1788341712&width=1024",
                    price: 170
                },
                         {
                    name: "28",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/28.1.jpg?v=1788341997&width=1024",
                    price: 170
                },
                                                                                  {
                    number: "011",
                    name: "Vanilla",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-11-vanilla-041554580648-primary.jpg?rev=e30d952c0e6a41169ffae243b421b00f&cx=0.54&cy=0.36&cw=1064&ch=1064&hash=458BDA3E6D8ED69D2768690044117D09",
                    price: 42
                },
                                                                                  {
                    number: "020",
                    name: "Sand",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-20-sand-041554247732-primary.jpg?rev=bfbf9e5005f8451fbcd934897b2a7abc&cx=0.49&cy=0.35&cw=1064&ch=1064&hash=15A401727FD42834B064D633849CBB98",
                    price: 42
                },
                                                                                  {
                    number: "022",
                    name: "Wheat",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-22-wheat-041554580679-primary.jpg?rev=7a2ca73924ab4ce88e8ca6e386f82353&cx=0.49&cy=0.37&cw=1064&ch=1064&hash=4956788D6BFB7F445879C67E7CA4F30C",
                    price: 42
                },
                                                                                  {
                    number: "030",
                    name: "Honey",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-30-honey-041554550467-primary.jpg?rev=77b42b373d9e4c93b38f73bbeae64f7e&cx=0&cy=0&cw=1064&ch=1064&hash=FC6AFB4EAA50D89ED673D57FC5DA3422",
                    price: 42
                },
                                                                                  {
                    number: "040",
                    name: "Caramel",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-40-caramel-041554550474-primary.jpg?rev=77e1302a92014417a17b823636f35fa0&cx=0&cy=0&cw=1064&ch=1064&hash=87B4CB7DA5605CED8C3E564966DA1B7C",
                    price: 42
                },
                                                                                  {
                    number: "057",
                    name: "Walnut",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-57-walnut-041554581492-primary.jpg?rev=abe1da214842479a967565c3550ad30b&cx=0.47&cy=0.31&cw=1064&ch=1064&hash=299E4AB85C44A02A57FD89BC11F1A6A7",
                    price: 42
                },
                                                       {
                    name: "Deep Chestnut",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84838_Open_A_R.png?v=1776967309&width=900&height=900&crop=center",
                    price: 40
                },
                  
                                                          {
                    name: "Fair Warm",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84821_Open_A_R.png?v=1776967306&width=900&height=900&crop=center",
                    price: 40
                },
                                                          {
                    name: "Light Beige",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84826_Open_A_R.png?v=1776967310&width=900&height=900&crop=center",
                    price: 40
                },
                                                          {
                    name: "Light Ivory",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84823_Open_A_R.png?v=1776967304&width=900&height=900&crop=center",
                    price: 40
                },
                                                          {
                    name: "Medium Beige",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84829_Open_A_R.png?v=1776967316&width=900&height=900&crop=center",
                    price: 40
                },
                                                          {
                    name: "Medium Golden",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84832_Open_A_R.png?v=1776967309&width=900&height=900&crop=center",
                    price: 40
                },
                                                          {
                    name: "Medium Warm",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84831_Open_A_R.png?v=1776967312&width=900&height=900&crop=center",
                    price: 40
                },
                                                          {
                    name: "Deep Chestnut",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84841_Open_A_R.png?v=1776967318&width=900&height=900&crop=center",
                    price: 40
                },
                
            ],

            Neutral: [
                {
                    name: "0.5N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_0.5_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    name: "01N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_01_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    name: "2.3N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_2.3_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    name: "3.8N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_04_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "04N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_04_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "4.5N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_4.5_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "5.8N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_5.8_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "6.2N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_6.2_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "6.3N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_6.3_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "07N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_07_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "7.3N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_7.3_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    name: "8.7N",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_8.7_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                             {
                    name: "16",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/16.1.jpg?v=1788341403&width=1024",
                    price: 170
                },
                               {
                    name: "22",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/22.1.jpg?v=1788341712&width=1024",
                    price: 170
                },
                                    {
                    name: "26",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/26.1.jpg?v=1788341997&width=1024",
                    price: 170
                },
                                       {
                    name: "30",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/30.1.jpg?v=1788341997&width=1024",
                    price: 170
                },
                                          {
                    name: "32",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/32.1.jpg?v=1788341996&width=1024",
                    price: 170
                },
                                              {
                    name: "34",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/34.1.jpg?v=1788342306&width=1024",
                    price: 170
                },
                                                 {
                    name: "38",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/38.1.jpg?v=1788342306&width=1024",
                    price: 170
                },
                                                      {
                    name: "005",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-05-ivory-041554550450-primary.jpg?rev=f202b80cf4b54743af7aca8538747251&cx=0&cy=0&cw=1064&ch=1064&hash=FEB163A2734C18B57619852771FA4693",
                    price: 42
                },
                                                         {
                    name: "015",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-15-light-041554247718-primary.jpg?rev=63e76df81b22419ea59c275ad269f4ca&cx=0.5&cy=0.37&cw=1064&ch=1064&hash=2807DBB28B40508FC4BE1EE4A746AE29",
                    price: 42
                },
                                                             {
                    name: "025",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-25-medium-041554247725-primary.jpg?rev=b4f6ec324f354ae0a3eff155768d4760&cx=0.52&cy=0.39&cw=1064&ch=1064&hash=B6BBCF2DB0F2CD18D77EC57A3165822D",
                    price: 42
                },
                                                                   {
                    name: "045",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-45-tan-041554550481-primary.jpg?rev=1aeacc11361d4077a1d4618dec187bb1&cx=0.53&cy=0.31&cw=1064&ch=1064&hash=24DC728EAAEC09D862774E2CE8982CD9",
                    price: 42
                },
                                                                          {
                    name: "060",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-60-cocoa-041554550504-primary.jpg?rev=eae94ba3c608406c998c9936f6b6689f&cx=0&cy=0&cw=1064&ch=1064&hash=2B11FD66B69B2CC6F1A611EB4C7C2E68",
                    price: 42
                },
                                                                              {
                    name: "070",
                    description: "Fit Me® Oil-Free Concealer",
                    image: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/face-makeup/concealer/fit-me-concealer/2026/packshots/maybelline-fit-me-concealer-2024-70-dark-coffee-041554581515-primary.jpg?rev=a52bb931c8a74746bcdb398ba883c262&cx=0&cy=0&cw=1064&ch=1064&hash=EC8BA827CA825998E2688B0BA15D7E4C",
                    price: 42
                },
                                          {
                    name: "Fair Beige",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84822_Open_A_R.png?v=1776967306&width=900&height=900&crop=center",
                    price: 40
                },
                                              {
                    name: "Light Sand",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84824_Open_A_R.png?v=1776967312&width=900&height=900&crop=center",
                    price: 40
                },
                                                   {
                    name: "Medium Neutral",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84824_Open_A_R.png?v=1776967312&width=900&height=900&crop=center",
                    price: 40
                },
            
                                                   {
                    name: "Tan Latte",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84835_Open_A_R.png?v=1776967311&width=900&height=900&crop=center",
                    price: 40
                },
                {                             
                     name: "Tan Sand",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84833_Open_A_R.png?v=1776967312&width=900&height=900&crop=center",
                    price: 40
                },
                                                   {
                    name: "Tan Neutral",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84836_Open_A_R.png?v=1776967327&width=900&height=900&crop=center",
                    price: 40
                },
                                                   {
                    name: "Rich Cocoa",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84842_Open_A_R.png?v=1776967320&width=900&height=900&crop=center",
                    price: 40
                },
                                                   {
                    name: "Rich Walnut",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84843_Open_A_R.png?v=1776967308&width=900&height=900&crop=center",
                    price: 40
                },
            ],

            Olive: [
                {
                    name: "3.2O",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_3.2_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
              {
                    name: "5.5O",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_5.5_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                   {
                    name: "06O",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_06_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                   {
                    name: "6.5O",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_06_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                   {
                    name: "8.1O",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_8.1_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                                                    {
                    name: "14",
                    description: "EVENS Moonglaze",
                    image: "https://moonglaze.co/cdn/shop/files/14.1.jpg?v=1788341403&width=1024",
                    price: 170
                },
                                                          {
                    name: "Deep Olive",
                    description: "Hydrating Camo Concealer",
                    image: "https://cdn.shopify.com/s/files/1/0661/2251/4520/files/84837_Open_A_R.png?v=1776967304&width=900&height=900&crop=center",
                    price: 40
                },
            ]

        }
    }

};

// =========================================
// RENDER SHADES
// =========================================

function renderShades() {
    if (!shadesGrid || !selectedProduct || !selectedUndertone) return;

    const t = translations[currentLanguage];
    const items = products[selectedProduct]?.shades?.[selectedUndertone] || [];

    const selectedProductEl = document.getElementById("selectedProduct");
    const selectedUndertoneEl = document.getElementById("selectedUndertone");

    if (selectedProductEl) {
        selectedProductEl.textContent =
            selectedProduct === "foundation" ? t.productNameFoundation : t.productNameConcealer;
    }

    if (selectedUndertoneEl) {
        selectedUndertoneEl.textContent = t.undertones[selectedUndertone] || selectedUndertone;
    }

    shadesGrid.innerHTML = items.map(item => {
        const imgSrc = item.image || item.iamge || item.Image || "";
        return `
            <article class="shade-card">
                ${imgSrc ? `
                    <div class="shade-product-image">
                        <img src="${imgSrc}" alt="${item.name} ${item.number}">
                    </div>
                ` : ""}
                <span class="shade-number">${t.shadeWord} ${item.number}</span>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <span class="shade-price">${item.price} ${t.currency}</span>
            </article>
        `;
    }).join("");
}

// =========================================
// LANGUAGE & NAVIGATION WIRING
// =========================================

function applyMakeupLanguage(nextLang) {
    currentLanguage = nextLang === "en" ? "en" : "ar";
    localStorage.setItem("siteLang", currentLanguage);

    const t = translations[currentLanguage];
    const rootHtml = html || document.documentElement;
    rootHtml.lang = currentLanguage;
    rootHtml.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    rootHtml.className = `lang-${currentLanguage}`;

    const btn = document.getElementById("langBtn");
    if (btn) {
        btn.textContent = currentLanguage === "ar" ? "E" : "ع";
    }

    const navMap = {
        "link-test": t.test,
        "link-porosity": t.porosity,
        "link-products": t.makeup,
        "link-palette": t.colors,
        "link-hair": t.hair
    };

    Object.entries(navMap).forEach(([id, label]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = label;
    });

    const textIds = [
        "eyebrow", "pageTitle", "pageSubtitle",
        "productHeading", "productDescription",
        "foundationTitle", "foundationText", "foundationCategory", "foundationExplore",
        "concealerTitle", "concealerText", "concealerCategory", "concealerExplore",
        "undertoneHeading", "undertoneDescription",
        "coolName", "warmName", "neutralName", "oliveName",
        "backProductsText", "backUndertonesText",
        "shadeEyebrow", "shadesTitle", "shadesDescription",
        "shadeNote", "footer-text"
    ];

    textIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && t[id] !== undefined) {
            el.textContent = t[id];
        }
    });

    if (selectedProduct && selectedUndertone) {
        renderShades();
    }
}

// =========================================
// SECTION NAVIGATION & EVENTS
// =========================================

productCards.forEach(card => {
    card.addEventListener("click", () => {
        selectedProduct = card.dataset.product;
        productSection?.classList.add("hidden-section");
        undertoneSection?.classList.remove("hidden-section");
        shadesSection?.classList.add("hidden-section");
    });
});

undertoneCards.forEach(card => {
    card.addEventListener("click", () => {
        selectedUndertone = card.dataset.undertone;
        undertoneSection?.classList.add("hidden-section");
        shadesSection?.classList.remove("hidden-section");
        renderShades();
    });
});

backToProducts?.addEventListener("click", () => {
    selectedUndertone = null;
    undertoneSection?.classList.add("hidden-section");
    shadesSection?.classList.add("hidden-section");
    productSection?.classList.remove("hidden-section");
});

backToUndertones?.addEventListener("click", () => {
    shadesSection?.classList.add("hidden-section");
    undertoneSection?.classList.remove("hidden-section");
});

document.addEventListener("click", (event) => {
    const clickedLang = event.target.closest("#langBtn");
    if (clickedLang) {
        applyMakeupLanguage(currentLanguage === "ar" ? "en" : "ar");
        return;
    }

    const clickedMenu = event.target.closest("#menuBtn");
    const navEl = document.getElementById("mainNav") || document.getElementById("nav");
    const menuEl = document.getElementById("menuBtn");
    if (clickedMenu && navEl && menuEl) {
        navEl.classList.toggle("active");
        navEl.classList.toggle("open");
        menuEl.classList.toggle("active");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("siteLang");
    applyMakeupLanguage(saved === "en" || saved === "ar" ? saved : currentLanguage);
});