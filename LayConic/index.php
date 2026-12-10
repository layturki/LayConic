<?php
session_start();

$isLoggedIn  = isset($_SESSION['user_email']);
$userEmail   = $_SESSION['user_email'] ?? '';
$userName    = $_SESSION['user_name'] ?? '';
$authError   = $_SESSION['auth_error'] ?? '';
$authSuccess = $_SESSION['auth_success'] ?? '';
$authMode    = $_SESSION['auth_mode'] ?? 'login';

unset($_SESSION['auth_error'], $_SESSION['auth_success'], $_SESSION['auth_mode']);
?>
<!DOCTYPE html>
<html lang="en" id="html" dir="ltr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#421b29">

    <title>ليكونيك — تجربة جمال شخصية</title>
    <meta name="description" content="ليكونيك (Layconic) منصة جمال تساعدك على اكتشاف أندرتون البشرة، مسامية الشعر، واختيار درجات المكياج وألوان الشعر ولوحة الألوان المناسبة لك.">

    <!-- أيقونة الموقع (Favicon) -->
    <link rel="icon" type="image/png" href="assets/logo.png">
    <link rel="apple-touch-icon" href="assets/logo.png">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">

 <style>
        .site-header .header-inner {
            position: relative;
        }
        .brand-stack {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 3px;
        }
        .brand-auth-row {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            font-size: 11px;
            line-height: 1.2;
            color: #ffffff;
        }
        .brand-auth-btn,
        .brand-logout-link,
        .brand-user-tag {
            background: transparent;
            border: none;
            padding: 0;
            color: #ffffff !important;
            font-size: 11px;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            white-space: nowrap;
        }
        .brand-auth-btn:hover,
        .brand-logout-link:hover {
            text-decoration: underline;
            opacity: 0.9;
        }
        .auth-flash {
            max-width: 1200px;
            margin: 12px auto 0;
            padding: 10px 16px;
            border-radius: 8px;
            font-size: 13px;
            text-align: center;
        }
        .auth-flash--error {
            background: #fdecec;
            color: #8b1e24;
            border: 1px solid #f3b7bc;
        }
        .auth-flash--success {
            background: #ecf8f0;
            color: #195c32;
            border: 1px solid #b4e3c4;
        }
        .auth-modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(25, 10, 16, 0.55);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            padding: 16px;
        }
        .auth-modal-backdrop.is-open {
            display: flex;
        }
        .auth-modal {
            background: #fffdfb;
            color: #261018;
            width: 100%;
            max-width: 400px;
            border-radius: 14px;
            padding: 24px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
            position: relative;
        }
        .auth-modal-close {
            position: absolute;
            top: 14px;
            right: 16px;
            background: transparent;
            border: none;
            font-size: 22px;
            cursor: pointer;
            color: #421b29;
        }
        .auth-tabs {
            display: flex;
            gap: 8px;
            margin-bottom: 18px;
            border-bottom: 1px solid #eadce1;
            padding-bottom: 10px;
        }
        .auth-tab {
            flex: 1;
            padding: 8px 10px;
            border: 1px solid #421b29;
            background: transparent;
            color: #421b29;
            border-radius: 999px;
            cursor: pointer;
            font-weight: 600;
            font-size: 13px;
        }
        .auth-tab.is-active {
            background: #421b29;
            color: #fff;
        }
        .auth-form {
            display: none;
            flex-direction: column;
            gap: 12px;
        }
        .auth-form.is-active {
            display: flex;
        }
        .auth-form label {
            font-size: 13px;
            font-weight: 600;
            color: #421b29;
        }
        .auth-form input {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #cbb4bd;
            border-radius: 8px;
            font-size: 14px;
            box-sizing: border-box;
        }
        .auth-submit {
            margin-top: 6px;
            background: #421b29;
            color: #fff;
            border: none;
            padding: 11px;
            border-radius: 999px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
        }
        .auth-hint {
            font-size: 12px;
            color: #6b4b56;
            margin: 0;
        }
    </style>
</head>

<body>
<div id="intro" class="site-intro" aria-hidden="true">
    <p class="intro-wordmark">LAYCONIC<span>.</span></p>
    <span class="intro-tagline">THE BEAUTY EDIT</span>
</div>

<header class="site-header" id="top">
    <div class="header-inner">
        <button class="menu-button" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">
            <span></span>
            <span></span>
        </button>

        <div class="brand-stack">
            <a class="wordmark" href="index.php">
                LAYCONIC<span>.</span>
            </a>
            <div class="brand-auth-row">
                <?php if ($isLoggedIn): ?>
                    <span class="brand-user-tag"><?= htmlspecialchars($userEmail, ENT_QUOTES, 'UTF-8') ?></span>
                    <span>·</span>
                    <a class="brand-logout-link" href="auth/logout.php">Logout</a>
                <?php else: ?>
                    <button type="button" class="brand-auth-btn" onclick="openAuthModal('login')">Login</button>
                    <span>/</span>
                    <button type="button" class="brand-auth-btn" onclick="openAuthModal('register')">Sign Up</button>
                <?php endif; ?>
            </div>
        </div>

        <nav class="nav main-nav" id="mainNav" aria-label="Primary navigation">
            <a href="pager/test.html" id="link-test">Find Your Undertone</a>
            <a href="pager/Hairporosity.html" id="link-porosity">Hair Porosity</a>
            <a href="pager/beauty-chat.html" id="link-ai">AI Assistant </a>
            <a href="pager/colores.html" id="link-palette">Color Palette</a>
            <a href="pager/haircolors.html" id="link-hair">Hair Colors</a>
        </nav>

        <button class="language-button" id="langBtn" type="button" aria-label="Switch language">
            ع
        </button>
    </div>
</header>

<?php if ($authError !== ''): ?>
    <div class="auth-flash auth-flash--error">
        <?= htmlspecialchars($authError, ENT_QUOTES, 'UTF-8') ?>
    </div>
<?php endif; ?>

<?php if ($authSuccess !== ''): ?>
    <div class="auth-flash auth-flash--success">
        <?= htmlspecialchars($authSuccess, ENT_QUOTES, 'UTF-8') ?>
    </div>
<?php endif; ?>

<!-- نافذة تسجيل الدخول وإنشاء الحساب -->
<div class="auth-modal-backdrop" id="authModal" aria-hidden="true">
    <div class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
        <button type="button" class="auth-modal-close" onclick="closeAuthModal()" aria-label="Close">&times;</button>
        <h3 id="authModalTitle" style="margin: 0 0 14px; color: #421b29;">LAYCONIC Account</h3>

        <div class="auth-tabs">
            <button type="button" class="auth-tab" id="tabLogin" onclick="switchAuthTab('login')">Login</button>
            <button type="button" class="auth-tab" id="tabRegister" onclick="switchAuthTab('register')">Sign Up</button>
        </div>

        <!-- نموذج تسجيل الدخول: إيميل + باسورد -->
        <form action="auth/login.php" method="POST" class="auth-form" id="formLogin">
            <label for="loginEmail">Email</label>
            <input type="email" id="loginEmail" name="email" required placeholder="name@example.com">

            <label for="loginPassword">Password</label>
            <input type="password" id="loginPassword" name="password" required placeholder="••••••••">

            <button type="submit" class="auth-submit">Login</button>
        </form>

        <!-- نموذج إنشاء حساب جديد: إيميل + باسورد فقط -->
        <form action="auth/register.php" method="POST" class="auth-form" id="formRegister">
            <label for="regEmail">Email</label>
            <input type="email" id="regEmail" name="email" required placeholder="name@example.com">

            <label for="regPassword">Password</label>
            <input type="password" id="regPassword" name="password" required placeholder="Example: Layan2026">
            <p class="auth-hint">يجب أن تحتوي كلمة المرور على حروف وأرقام.</p>

            <button type="submit" class="auth-submit">Sign Up</button>
        </form>
    </div>
</div>

<div id="intro" aria-hidden="true"></div>

<main>

    <!-- HERO SECTION -->
    <section class="hero-editorial">

        <div class="hero-copy">

            <p class="eyebrow">THE BEAUTY EDIT · 01</p>

            <p class="hero-kicker">
                A MORE PERSONAL KIND OF BEAUTY
            </p>

            <h1 id="card-title">
                Beauty begins<br>
                <em>with knowing you.</em>
            </h1>

            <p class="hero-description" id="card-text">
                Discover the tones, colors and beauty choices that feel naturally yours.
            </p>

            <div class="hero-actions">

                <a class="button-primary" href="pager/test.html" id="undertone-link">
                    Discover your undertone
                    <span>↗</span>
                </a>

                <a class="text-link" href="pager/Hairporosity.html" id="porosity-link">
                    Explore hair porosity
                </a>

            </div>

            <div class="hero-index">
                <span>01</span>
                <i></i>
                <span>THE ART OF YOU</span>
            </div>

        </div>


        <div class="hero-visual">

            <img
                src="https://i.pinimg.com/736x/03/4b/09/034b09b16240b3276154fba677addb9a.jpg"
                alt="Beauty editorial"
            >

            <div class="image-caption">
                BEAUTY, WITH INTENTION.
            </div>

            <div class="vertical-note">
                LAYCONIC JOURNAL — EST. 2026
            </div>

        </div>

    </section>


    <!-- INTRO STRIP -->
    <section class="intro-strip">

        <span class="strip-line"></span>

        <p>YOUR FEATURES. YOUR COLORS. YOUR SIGNATURE.</p>

        <span class="strip-line"></span>

    </section>


    <!-- UNDERTONE SECTION -->
    <section class="editorial-section">

        <div class="section-heading">

            <div>
                <p class="eyebrow">01 / KNOW YOURSELF</p>

                <h2>
                    The details <em>make you.</em>
                </h2>
            </div>

            <p class="section-intro">
                A little knowledge can change the way you choose your beauty essentials.
                Start with what makes you, you.
            </p>

        </div>


        <article class="feature-story" id="infoCard">

            <div class="feature-image">

                <img
                    src="https://www.glam.com/img/gallery/hairstylist-and-artistic-director-on-the-role-your-skin-undertone-plays-when-choosing-a-hair-color/intro-1669847807.jpg"
                    alt="Natural beauty portrait"
                >

                <span class="photo-number">01</span>

            </div>


            <div class="feature-content">

                <p class="eyebrow">THE SKIN EDIT</p>

                <h3 id="infoTitle">
                    Find your undertone
                </h3>

                <p class="story-lead" id="shortDesc">
                    The subtle color beneath your skin makes all the difference.
                </p>

                <p class="story-body" id="fullDesc"></p>

                <button
                    class="text-link-button"
                    id="toggleBtn"
                    type="button"
                    onclick="toggleInfo()"
                >
                    Read the story
                    <span>↗</span>
                </button>

                <a class="button-outline" href="pager/test.html">
                    TAKE THE UNDERTONE TEST
                </a>

            </div>

        </article>

    </section>


    <!-- HAIR POROSITY SECTION -->
    <section class="editorial-section split-section">

        <article class="split-story" id="hairCard">

            <div class="split-image">

                <img
                    src="https://global.vitagreen.com/cdn/shop/articles/how-to-care-style-the-4-hair-types-for-african-americans-396917.png?v=1744881351"
                    alt="Glossy hair editorial"
                >

            </div>


            <div class="split-copy">

                <p class="eyebrow">02 / THE HAIR EDIT</p>

                <h3 id="hairTitle">
                    Understand your hair
                </h3>

                <p id="hairShort">
                    Discover what your hair needs, starting with its porosity.
                </p>

                <p class="story-body" id="hairFull"></p>

                <button
                    class="text-link-button"
                    id="hairBtn"
                    type="button"
                    onclick="toggleHair()"
                >
                    Read the story
                    <span>↗</span>
                </button>

                <a class="button-outline" href="pager/Hairporosity.html">
                    DISCOVER HAIR POROSITY
                </a>

            </div>

        </article>


        <div class="side-quote">

            <span class="quote-mark">“</span>

            <p>
                THE BEST BEAUTY ROUTINE IS THE ONE THAT UNDERSTANDS YOU.
            </p>

            <span class="quote-rule"></span>

            <small>THE LAYCONIC POINT OF VIEW</small>

        </div>

    </section>


    <!-- BEAUTY DIRECTORY -->
    <section class="beauty-directory">

        <div class="directory-heading">

            <p class="eyebrow">THE LAYCONIC DIRECTORY</p>

            <h2>
                Your beauty, <em>beautifully considered.</em>
            </h2>

            <p>
                Explore the edits made to help you find what works for you.
            </p>

        </div>


        <div class="directory-grid">


            <!-- MAKEUP -->
            <a
                class="directory-card directory-large"
                href="pager/makeup.html"
                id="makeupCard"
            >

                <img
                    src="https://i.pinimg.com/originals/5b/86/e9/5b86e9ab8273d036334eaf74d5698728.gif"
                    alt="Makeup products"
                >

                <span class="directory-number">01</span>

                <span class="directory-overlay">

                    <small>THE MAKEUP EDIT</small>

                    <strong id="makeupTitle">
                        Makeup products
                    </strong>

                    <span id="makeupShort">
                        Find shades that complement your undertone.
                    </span>

                    <b id="makeupBtn">
                        EXPLORE THE EDIT ↗
                    </b>

                </span>

            </a>


            <!-- HAIR COLORS -->
            <a
                class="directory-card"
                href="pager/haircolors.html"
                id="hairColorCard"
            >

                <img
                    src="https://i.pinimg.com/originals/98/3d/da/983dda59881c584b7f8eac1182dd698e.gif"
                    alt="Hair color inspiration"
                >

                <span class="directory-number">02</span>

                <span class="directory-overlay">

                    <small>THE COLOR EDIT</small>

                    <strong id="hairColorTitle">
                        Hair color guide
                    </strong>

                    <span id="hairColorText">
                        Explore hair colors for your features.
                    </span>

                    <b id="hairColorBtn">
                        DISCOVER COLORS ↗
                    </b>

                </span>

            </a>


            <!-- COLOR PALETTE -->
            <a
                class="directory-card"
                href="pager/colores.html"
                id="ColorCard"
            >

                <img
                    src="https://i.pinimg.com/originals/94/1d/e2/941de27aeeb114e243732a351cec9f9c.gif"
                    alt="Coordinated color palette"
                >

                <span class="directory-number">03</span>

                <span class="directory-overlay">

                    <small>THE PALETTE EDIT</small>

                    <strong id="colorTitle">
                        Your color palette
                    </strong>

                    <span id="colorShort">
                        Discover colors that bring your look together.
                    </span>

                    <b id="colorBtn">
                        FIND YOUR PALETTE ↗
                    </b>

                </span>

            </a>

        </div>

    </section>


    <!-- CLOSING SECTION -->
    <section class="closing-banner">

        <p class="eyebrow">A NOTE FROM LAYCONIC</p>

        <h2>
            Beauty is not about changing who you are.
            <br>
            <em>It is about seeing yourself clearly.</em>
        </h2>

        <a href="pager/test.html" class="closing-link">
            BEGIN YOUR BEAUTY EDIT
            <span>↗</span>
        </a>

    </section>

</main>


<!-- FOOTER -->
<footer class="site-footer site-footer--detailed">
    <div class="footer-main">
        <div class="footer-brand">
            <a class="footer-wordmark" href="index.php">
                LAYCONIC<span>.</span>
            </a>
            <p class="footer-description">
                A more personal kind of beauty.
                Discover your undertone, understand your hair porosity,
                and curate shades and colors tailored to your features.
            </p>
            <span class="footer-edition">THE BEAUTY EDIT · ISSUE 01 · EST. 2026</span>
        </div>

        <div class="footer-column">
            <h4>EXPLORE</h4>
            <a href="index.php">Home</a>
            <a href="pager/test.html">Find Your Undertone</a>
            <a href="pager/Hairporosity.html">Hair Porosity</a>
            <a href="pager/makeup.html">Makeup</a>
            <a href="pager/colores.html">Color Palette</a>
            <a href="pager/haircolors.html">Hair Colors</a>
        </div>

        <div class="footer-column footer-contact">
            <h4>GET IN TOUCH</h4>
            <p>Have a question, feedback, or collaboration idea?</p>
            <a href="mailto:layan.turki@example.com">layan.prog26@gmail.com</a>
            <a
                href="https://www.linkedin.com/in/layan-alqahtani-461957387/"
                target="_blank"
                rel="noopener noreferrer"
            >
                LinkedIn ↗
            </a>
        </div>

        <div class="footer-column footer-developer">
            <h4>THE CREATOR</h4>
            <p class="developer-label">DESIGNED & DEVELOPED BY</p>
            <span class="developer-name">Layan Turki</span>
            <p class="developer-description">
                Creative direction, editorial system & front-end engineering.
            </p>
        </div>
    </div>

    <div class="footer-bottom">
        <span>© 2026 LAYCONIC. ALL RIGHTS RESERVED.</span>
        <span class="footer-bottom-center">THE BEAUTY EDIT · CURATED WITH INTENTION</span>
        <a href="#top">BACK TO TOP ↑</a>
    </div>
</footer>

<script>
    const authModal = document.getElementById('authModal');
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const formLogin = document.getElementById('formLogin');
    const formRegister = document.getElementById('formRegister');

    function openAuthModal(mode = 'login') {
        switchAuthTab(mode);
        authModal.classList.add('is-open');
        authModal.setAttribute('aria-hidden', 'false');
    }

    function closeAuthModal() {
        authModal.classList.remove('is-open');
        authModal.setAttribute('aria-hidden', 'true');
    }

    function switchAuthTab(mode) {
        const isRegister = mode === 'register';
        tabLogin.classList.toggle('is-active', !isRegister);
        tabRegister.classList.toggle('is-active', isRegister);
        formLogin.classList.toggle('is-active', !isRegister);
        formRegister.classList.toggle('is-active', isRegister);
    }

    authModal.addEventListener('click', function (e) {
        if (e.target === authModal) {
            closeAuthModal();
        }
    });

    <?php if ($authError !== ''): ?>
    openAuthModal(<?= json_encode($authMode) ?>);
    <?php endif; ?>
</script>

<script src="script.js"></script>
<script src="back-button.js"></script>

</body>
</html>