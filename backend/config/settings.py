"""Django settings for the Promovis backend (website CMS, portfolio, blog and enquiries)."""

from pathlib import Path

from decouple import Csv, config
from django.templatetags.static import static
from django.urls import reverse_lazy

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = config("DJANGO_SECRET_KEY")
DEBUG = config("DJANGO_DEBUG", default=False, cast=bool)
ALLOWED_HOSTS = config("DJANGO_ALLOWED_HOSTS", default="localhost,127.0.0.1", cast=Csv())
CSRF_TRUSTED_ORIGINS = config("DJANGO_CSRF_TRUSTED_ORIGINS", default="", cast=Csv())

FRONTEND_URL = config("FRONTEND_URL", default="http://localhost:3000").rstrip("/")
FRONTEND_REVALIDATE_SECRET = config("FRONTEND_REVALIDATE_SECRET", default="")

INSTALLED_APPS = [
    "unfold",
    "unfold.contrib.filters",
    "unfold.contrib.forms",
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "corsheaders",
    "django_filters",
    "website.apps.WebsiteConfig",
    "blog.apps.BlogConfig",
    "portfolio.apps.PortfolioConfig",
    "contact.apps.ContactConfig",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

LANGUAGE_CODE = "en-us"
TIME_ZONE = "Asia/Kolkata"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
STATICFILES_DIRS = [BASE_DIR / "static"]
MEDIA_URL = "media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

LOGIN_URL = "admin:login"
LOGIN_REDIRECT_URL = "admin:index"

# Uploads: keep images reasonable for a marketing site.
DATA_UPLOAD_MAX_MEMORY_SIZE = 10 * 1024 * 1024
FILE_UPLOAD_MAX_MEMORY_SIZE = 10 * 1024 * 1024

CORS_ALLOWED_ORIGINS = config(
    "CORS_ALLOWED_ORIGINS", default="http://localhost:3000,http://127.0.0.1:3000", cast=Csv()
)
CORS_URLS_REGEX = r"^/api/.*$"

REST_FRAMEWORK = {
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.AllowAny"],
    "DEFAULT_RENDERER_CLASSES": ["rest_framework.renderers.JSONRenderer"],
    "DEFAULT_THROTTLE_RATES": {"enquiry": "10/hour"},
}

if not DEBUG:
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    SECURE_SSL_REDIRECT = True
    SECURE_HSTS_SECONDS = 60 * 60 * 24 * 30
    SECURE_CONTENT_TYPE_NOSNIFF = True


def _perm(perm):
    return lambda request: request.user.has_perm(perm)


UNFOLD = {
    "SITE_TITLE": "Promovis Admin",
    "SITE_HEADER": "Promovis",
    "SITE_SUBHEADER": "Website admin",
    "SITE_URL": FRONTEND_URL,
    "SITE_ICON": {
        "light": lambda request: static("brand/mark-dark.png"),
        "dark": lambda request: static("brand/mark-light.png"),
    },
    "SITE_FAVICONS": [
        {"rel": "icon", "sizes": "512x512", "type": "image/png", "href": lambda request: static("brand/icon.png")},
    ],
    "SHOW_HISTORY": True,
    "SHOW_VIEW_ON_SITE": True,
    "DASHBOARD_CALLBACK": "config.dashboard.dashboard_callback",
    "ENVIRONMENT": "config.dashboard.environment_callback",
    "STYLES": [lambda request: static("admin/promovis.css")],
    "LOGIN": {"image": lambda request: static("brand/login.jpg")},
    "COLORS": {
        "primary": {
            "50": "oklch(97.4% .016 304)",
            "100": "oklch(94.4% .035 304)",
            "200": "oklch(89.6% .07 304)",
            "300": "oklch(81.6% .125 304)",
            "400": "oklch(70.6% .2 304)",
            "500": "oklch(60.6% .25 304)",
            "600": "oklch(54% .255 304)",
            "700": "oklch(47.6% .225 304)",
            "800": "oklch(41% .185 304)",
            "900": "oklch(35% .15 304)",
            "950": "oklch(25% .11 304)",
        },
    },
    "SIDEBAR": {
        "show_search": True,
        "show_all_applications": False,
        "navigation": [
            {
                "title": "Overview",
                "items": [
                    {"title": "Dashboard", "icon": "space_dashboard", "link": reverse_lazy("admin:index")},
                    {
                        "title": "Enquiries",
                        "icon": "inbox",
                        "link": reverse_lazy("admin:contact_enquiry_changelist"),
                        "badge": "contact.admin.new_enquiries_badge",
                        "permission": _perm("contact.view_enquiry"),
                    },
                ],
            },
            {
                "title": "Website",
                "collapsible": True,
                "items": [
                    {"title": "Contact & settings", "icon": "tune", "link": reverse_lazy("admin:website_sitesettings_changelist"), "permission": _perm("website.view_sitesettings")},
                    {"title": "Social links", "icon": "share", "link": reverse_lazy("admin:website_sociallink_changelist"), "permission": _perm("website.view_sociallink")},
                    {"title": "Services", "icon": "design_services", "link": reverse_lazy("admin:website_service_changelist"), "permission": _perm("website.view_service")},
                    {"title": "Featured work", "icon": "photo_library", "link": reverse_lazy("admin:website_featuredproject_changelist"), "permission": _perm("website.view_featuredproject")},
                    {"title": "Stats", "icon": "monitoring", "link": reverse_lazy("admin:website_stat_changelist"), "permission": _perm("website.view_stat")},
                    {"title": "Process steps", "icon": "route", "link": reverse_lazy("admin:website_processstep_changelist"), "permission": _perm("website.view_processstep")},
                    {"title": "Testimonials", "icon": "format_quote", "link": reverse_lazy("admin:website_testimonial_changelist"), "permission": _perm("website.view_testimonial")},
                    {"title": "Marquee words", "icon": "text_rotation_none", "link": reverse_lazy("admin:website_marqueeword_changelist"), "permission": _perm("website.view_marqueeword")},
                ],
            },
            {
                "title": "Portfolio",
                "collapsible": True,
                "items": [
                    {"title": "Case studies", "icon": "cases", "link": reverse_lazy("admin:portfolio_casestudy_changelist"), "permission": _perm("portfolio.view_casestudy")},
                    {"title": "Journey steps", "icon": "timeline", "link": reverse_lazy("admin:portfolio_journeystep_changelist"), "permission": _perm("portfolio.view_journeystep")},
                ],
            },
            {
                "title": "Insights",
                "collapsible": True,
                "items": [
                    {"title": "Articles", "icon": "article", "link": reverse_lazy("admin:blog_post_changelist"), "permission": _perm("blog.view_post")},
                ],
            },
            {
                "title": "Team",
                "collapsible": True,
                "items": [
                    {"title": "Users", "icon": "person", "link": reverse_lazy("admin:auth_user_changelist"), "permission": _perm("auth.view_user")},
                    {"title": "Groups & roles", "icon": "group", "link": reverse_lazy("admin:auth_group_changelist"), "permission": _perm("auth.view_group")},
                ],
            },
        ],
    },
}
