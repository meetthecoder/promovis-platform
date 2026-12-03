from rest_framework.response import Response
from rest_framework.views import APIView

from blog.api import post_summary
from blog.models import Post
from contact.models import Enquiry

from .common import split_lines
from .models import FeaturedProject, MarqueeWord, ProcessStep, Service, SiteSettings, SocialLink, Stat, Testimonial


def media_url(request, field):
    return request.build_absolute_uri(field.url) if field else None


class SiteView(APIView):
    """Contact details and links used on every page."""

    def get(self, request):
        site = SiteSettings.load()
        if not site:
            return Response({"detail": "Site settings have not been set up yet."}, status=404)
        socials = [
            {"label": link.get_platform_display(), "href": link.url, "icon": link.platform}
            for link in SocialLink.objects.filter(is_active=True)
        ]
        socials.append({"label": "WhatsApp", "href": site.whatsapp_url, "icon": "whatsapp"})
        return Response(
            {
                "contact": {
                    "email": site.email,
                    "phone": site.phone,
                    "phoneHref": site.phone_href,
                    "mapLabel": site.map_label,
                    "mapUrl": site.map_url,
                    "whatsappUrl": site.whatsapp_url,
                },
                "socials": socials,
                "serviceOptions": list(Service.objects.filter(is_active=True).values_list("title", flat=True)),
                "budgetOptions": [{"value": value, "label": label} for value, label in Enquiry.BUDGETS],
            }
        )


class HomeView(APIView):
    """Everything the homepage sections need, in one request."""

    def get(self, request):
        site = SiteSettings.load()
        return Response(
            {
                "manifesto": site.manifesto if site else "",
                "marqueeWords": list(MarqueeWord.objects.filter(is_active=True).values_list("text", flat=True)),
                "stats": [
                    {"value": s.value, "suffix": s.suffix, "label": s.label}
                    for s in Stat.objects.filter(is_active=True)
                ],
                "services": [
                    {"title": s.title, "blurb": s.blurb, "tags": s.tag_list, "icon": s.icon}
                    for s in Service.objects.filter(is_active=True)
                ],
                "projects": [
                    {
                        "client": p.client,
                        "title": p.title,
                        "tags": split_lines(p.tags),
                        "year": p.year,
                        "mark": p.mark,
                        "color": p.color,
                        "image": media_url(request, p.image),
                        "link": p.link,
                    }
                    for p in FeaturedProject.objects.filter(is_active=True)
                ],
                "processSteps": [
                    {"title": s.title, "time": s.duration, "copy": s.description, "points": split_lines(s.points)}
                    for s in ProcessStep.objects.filter(is_active=True)
                ],
                "testimonials": [
                    {"quote": t.quote, "name": t.name, "role": t.role, "company": t.company}
                    for t in Testimonial.objects.filter(is_active=True)
                ],
                "posts": [post_summary(request, p) for p in Post.objects.filter(is_published=True)[:3]],
            }
        )
