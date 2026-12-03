import json
from datetime import datetime
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils.text import slugify

from blog.models import Post
from portfolio.models import (
    CaseColor,
    CaseFact,
    CaseStanding,
    CaseStudy,
    CaseTopic,
    JourneyCard,
    JourneyDeliverable,
    JourneyStep,
)
from website.models import (
    FeaturedProject,
    MarqueeWord,
    ProcessStep,
    Service,
    SiteSettings,
    SocialLink,
    Stat,
    Testimonial,
)

SEED_FILE = Path(__file__).resolve().parents[2] / "seed" / "content.json"
STATUS = {"Completed": "completed", "In progress": "in_progress", "Drafted": "drafted"}
PROJECT_COLORS = ["violet", "teal", "ember", "amber", "blue"]
POST_COLORS = ["violet", "teal", "ember"]
CMS_MODELS = [
    Post, CaseStudy, SiteSettings, SocialLink, Service, FeaturedProject, Stat, ProcessStep, Testimonial, MarqueeWord,
]


def lines(items):
    return "\n".join(items or [])


class Command(BaseCommand):
    help = "Load the website's starting content into the admin (safe to run again)."

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true", help="Delete existing website content first.")

    @transaction.atomic
    def handle(self, *args, reset=False, **options):
        if reset:
            for model in CMS_MODELS:
                model.objects.all().delete()
        elif SiteSettings.objects.exists():
            self.stdout.write(self.style.WARNING("Content already exists. Use --reset to replace it."))
            return

        data = json.loads(SEED_FILE.read_text())
        self._site(data)
        self._home(data)
        self._posts(data["posts"])
        for order, case in enumerate(data["caseStudies"]):
            self._case(case, order)
        self.stdout.write(self.style.SUCCESS("Website content loaded."))

    def _site(self, data):
        contact = data["contact"]
        wa = urlparse(contact["whatsappUrl"])
        SiteSettings.objects.create(
            email=contact["email"],
            phone=contact["phone"],
            whatsapp_number=wa.path.strip("/"),
            whatsapp_message=parse_qs(wa.query).get("text", [""])[0],
            map_label=contact["mapLabel"],
            map_url=contact["mapUrl"],
            manifesto=data["manifesto"],
        )
        for i, s in enumerate(data["socials"]):
            SocialLink.objects.create(platform=s["icon"], url=s["href"], order=i)

    def _home(self, data):
        for i, word in enumerate(data["marqueeWords"]):
            MarqueeWord.objects.create(text=word, order=i)
        for i, s in enumerate(data["stats"]):
            Stat.objects.create(value=s["value"], suffix=s["suffix"], label=s["label"], order=i)
        for i, s in enumerate(data["services"]):
            Service.objects.create(title=s["title"], blurb=s["blurb"], tags=lines(s["tags"]), icon=s["icon"], order=i)
        for i, p in enumerate(data["projects"]):
            FeaturedProject.objects.create(
                client=p["client"], title=p["title"], tags=lines(p["tags"]), year=p["year"], mark=p["mark"],
                color=PROJECT_COLORS[i % len(PROJECT_COLORS)], order=i,
            )
        for i, s in enumerate(data["processSteps"]):
            ProcessStep.objects.create(
                title=s["title"], duration=s["time"], description=s["copy"], points=lines(s["points"]), order=i
            )
        for i, t in enumerate(data["testimonials"]):
            Testimonial.objects.create(quote=t["quote"], name=t["name"], role=t["role"], company=t["company"], order=i)

    def _posts(self, posts):
        # These were placeholder cards without article text, so they start as drafts.
        for i, p in enumerate(posts):
            Post.objects.create(
                title=p["title"],
                slug=slugify(p["title"])[:50],
                category=p["category"],
                excerpt="Draft — add a short summary for the article card.",
                body="<p>Write your article here.</p>",
                color=POST_COLORS[i % len(POST_COLORS)],
                is_published=False,
                published_at=datetime.strptime(p["date"], "%b %d, %Y").date(),
            )

    def _case(self, c, order):
        case = CaseStudy.objects.create(
            client=c["client"], slug=c["slug"], industry=c["industry"], role=c["role"], location=c["location"],
            year=c["year"], status=STATUS[c["status"]], title=c["title"], brief=c["brief"], approach=c["approach"],
            audience=lines(c["audience"]), services=lines(c["services"]),
            theme_bg=c["theme"]["bg"], theme_ink=c["theme"]["ink"],
            theme_accent=c["theme"]["accent"], theme_soft=c["theme"]["soft"],
            website_label=(c.get("website") or {}).get("label", ""),
            website_url=(c.get("website") or {}).get("href", ""),
            order=order,
        )
        for i, col in enumerate(c["palette"]):
            CaseColor.objects.create(case_study=case, name=col["name"], hex=col["hex"], order=i)
        for i, f in enumerate(c["facts"]):
            CaseFact.objects.create(case_study=case, value=f["value"], label=f["label"], order=i)
        for i, t in enumerate(c["topics"]):
            CaseTopic.objects.create(case_study=case, group=t["group"], items=lines(t["items"]), order=i)
        for i, s in enumerate(c["standing"]):
            CaseStanding.objects.create(case_study=case, label=s["label"], value=s["value"], status=STATUS[s["status"]], order=i)

        for i, step in enumerate(c["journey"]):
            v = step["visual"]
            js = JourneyStep.objects.create(
                case_study=case, order=i, title=step["title"], description=step["copy"], visual=v["kind"],
                tags=lines(v.get("tags")), logo_note=v.get("logoNote", ""), type_note=v.get("typeNote", ""),
                pillars=lines(v.get("pillars")), regions=lines(v.get("regions")), tone=lines(v.get("tone")),
                hooks=lines(v.get("hooks")), languages=lines(v.get("languages")),
                site_url=v.get("url", ""), sections=lines(v.get("sections")), channels=lines(v.get("channels")),
            )
            for j, item in enumerate(step["items"]):
                JourneyDeliverable.objects.create(step=js, label=item["label"], status=STATUS[item["status"]], order=j)
            for j, card in enumerate(v.get("cards", [])):
                JourneyCard.objects.create(
                    step=js, kicker=card["kicker"], title=card["title"], format=card["format"], order=j
                )
