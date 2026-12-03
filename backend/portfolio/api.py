from django.db.models import Prefetch
from rest_framework.response import Response
from rest_framework.views import APIView

from website.common import split_lines

from .models import CaseStudy, JourneyStep


def visual_payload(request, case, step):
    kind = step.visual
    if kind == "identity":
        return {
            "kind": kind,
            "name": case.client,
            "role": case.role,
            "location": case.location.split(",")[0].strip(),
            "tags": step.lines("tags"),
        }
    if kind == "palette":
        return {"kind": kind, "logoNote": step.logo_note, "typeNote": step.type_note}
    if kind == "strategy":
        return {"kind": kind, "pillars": step.lines("pillars"), "regions": step.lines("regions"), "tone": step.lines("tone")}
    if kind == "copy":
        return {"kind": kind, "hooks": step.lines("hooks"), "languages": step.lines("languages")}
    if kind == "creatives":
        return {
            "kind": kind,
            "cards": [
                {
                    "kicker": card.kicker,
                    "title": card.title,
                    "format": card.format,
                    "image": request.build_absolute_uri(card.image.url) if card.image else None,
                }
                for card in step.cards.all()
            ],
        }
    if kind == "website":
        return {"kind": kind, "url": step.site_url, "sections": step.lines("sections")}
    return {"kind": "channels", "channels": step.lines("channels")}


def case_payload(request, case):
    return {
        "slug": case.slug,
        "client": case.client,
        "role": case.role,
        "location": case.location,
        "industry": case.industry,
        "title": case.title,
        "year": case.year,
        "status": case.get_status_display(),
        "theme": {"bg": case.theme_bg, "ink": case.theme_ink, "accent": case.theme_accent, "soft": case.theme_soft},
        "palette": [{"name": c.name, "hex": c.hex.upper()} for c in case.palette.all()],
        "brief": case.brief,
        "approach": case.approach,
        "audience": split_lines(case.audience),
        "services": split_lines(case.services),
        "facts": [{"value": f.value, "label": f.label} for f in case.facts.all()],
        "journey": [
            {
                "title": step.title,
                "copy": step.description,
                "items": [{"label": i.label, "status": i.get_status_display()} for i in step.items.all()],
                "visual": visual_payload(request, case, step),
            }
            for step in case.steps.all()
        ],
        "topics": [{"group": t.group, "items": split_lines(t.items)} for t in case.topics.all()],
        "standing": [{"label": s.label, "value": s.value, "status": s.get_status_display()} for s in case.standing.all()],
        "website": {"label": case.website_label, "href": case.website_url} if case.website_url else None,
    }


class CaseStudyListView(APIView):
    def get(self, request):
        cases = CaseStudy.objects.filter(is_active=True).prefetch_related(
            "palette",
            "facts",
            "topics",
            "standing",
            Prefetch("steps", queryset=JourneyStep.objects.prefetch_related("items", "cards")),
        )
        return Response([case_payload(request, c) for c in cases])
