from datetime import timedelta

from django.conf import settings
from django.urls import reverse
from django.utils import timezone

from blog.models import Post
from contact.models import Enquiry
from portfolio.models import CaseStudy
from website.models import SiteSettings


def environment_callback(request):
    return ["Development", "warning"] if settings.DEBUG else None


def dashboard_callback(request, context):
    now = timezone.now()
    month_ago = now - timedelta(days=30)
    enquiries = Enquiry.objects.all()
    site = SiteSettings.load()

    context.update(
        {
            "frontend_url": settings.FRONTEND_URL,
            "greeting": "Good morning" if timezone.localtime().hour < 12 else "Good afternoon" if timezone.localtime().hour < 17 else "Good evening",
            "kpis": [
                {
                    "label": "New enquiries",
                    "value": enquiries.filter(status="new").count(),
                    "hint": "Waiting for a reply",
                    "icon": "mark_email_unread",
                    "link": reverse("admin:contact_enquiry_changelist") + "?status__exact=new",
                    "accent": True,
                },
                {
                    "label": "Enquiries this month",
                    "value": enquiries.filter(created_at__gte=month_ago).count(),
                    "hint": f"{enquiries.filter(status='won', updated_at__gte=month_ago).count()} won in the last 30 days",
                    "icon": "inbox",
                    "link": reverse("admin:contact_enquiry_changelist"),
                },
                {
                    "label": "Case studies",
                    "value": CaseStudy.objects.filter(is_active=True).count(),
                    "hint": "Live on /portfolio",
                    "icon": "cases",
                    "link": reverse("admin:portfolio_casestudy_changelist"),
                },
                {
                    "label": "Articles",
                    "value": Post.objects.filter(is_published=True).count(),
                    "hint": f"{Post.objects.filter(is_published=False).count()} in drafts",
                    "icon": "article",
                    "link": reverse("admin:blog_post_changelist"),
                },
            ],
            "recent_enquiries": enquiries[:6],
            "quick_actions": [
                {"label": "Write an article", "icon": "edit_note", "link": reverse("admin:blog_post_add")},
                {"label": "Add a case study", "icon": "add_business", "link": reverse("admin:portfolio_casestudy_add")},
                {"label": "Edit contact details", "icon": "contact_phone", "link": reverse("admin:website_sitesettings_changelist")},
                {"label": "Update services", "icon": "design_services", "link": reverse("admin:website_service_changelist")},
            ],
            "site_ready": bool(site),
        }
    )
    return context
