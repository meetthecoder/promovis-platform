from django.conf import settings
from django.contrib import admin
from django.db import models
from unfold.admin import ModelAdmin, StackedInline, TabularInline
from unfold.decorators import display
from unfold.widgets import UnfoldAdminColorInputWidget, UnfoldAdminTextareaWidget

from .models import (
    CaseColor,
    CaseFact,
    CaseStanding,
    CaseStudy,
    CaseTopic,
    JourneyCard,
    JourneyDeliverable,
    JourneyStep,
)

COMPACT_TEXT = {models.TextField: {"widget": UnfoldAdminTextareaWidget(attrs={"rows": 4})}}
STATUS_LABELS = {"Completed": "success", "In progress": "warning", "Drafted": "info"}
COLOR_FIELDS = {"hex", "theme_bg", "theme_ink", "theme_accent", "theme_soft"}


class ColorPickerMixin:
    def formfield_for_dbfield(self, db_field, request, **kwargs):
        if db_field.name in COLOR_FIELDS:
            kwargs["widget"] = UnfoldAdminColorInputWidget()
        return super().formfield_for_dbfield(db_field, request, **kwargs)


class SortableInline:
    ordering_field = "order"
    hide_ordering_field = True
    extra = 0


class CaseColorInline(ColorPickerMixin, SortableInline, TabularInline):
    model = CaseColor
    fields = ["name", "hex", "order"]
    tab = True
    verbose_name_plural = "Brand palette"


class CaseFactInline(SortableInline, TabularInline):
    model = CaseFact
    fields = ["value", "label", "order"]
    tab = True
    verbose_name_plural = "Key facts"


class JourneyStepInline(SortableInline, TabularInline):
    model = JourneyStep
    fields = ["title", "visual", "order"]
    show_change_link = True
    tab = True
    verbose_name_plural = "Journey steps"


class CaseTopicInline(SortableInline, StackedInline):
    model = CaseTopic
    fields = ["group", "items", "order"]
    formfield_overrides = COMPACT_TEXT
    tab = True
    verbose_name_plural = "Content themes"


class CaseStandingInline(SortableInline, TabularInline):
    model = CaseStanding
    fields = ["label", "value", "status", "order"]
    tab = True
    verbose_name_plural = "Where it stands"


@admin.register(CaseStudy)
class CaseStudyAdmin(ColorPickerMixin, ModelAdmin):
    list_display = ["summary", "status_label", "year", "is_active"]
    list_editable = ["is_active"]
    ordering_field = "order"
    hide_ordering_field = True
    search_fields = ["client", "title", "industry"]
    prepopulated_fields = {"slug": ("client",)}
    warn_unsaved_form = True
    formfield_overrides = COMPACT_TEXT
    fieldsets = (
        (
            "Overview",
            {
                "classes": ["tab"],
                "fields": (
                    ("client", "slug"),
                    ("industry", "year"),
                    ("role", "location"),
                    ("status", "is_active"),
                ),
            },
        ),
        ("Story", {"classes": ["tab"], "fields": ("title", "brief", "approach", ("audience", "services"))}),
        (
            "Colours & links",
            {
                "classes": ["tab"],
                "description": "The case study page is drawn in the client's own colours.",
                "fields": (("theme_bg", "theme_ink"), ("theme_accent", "theme_soft"), ("website_label", "website_url")),
            },
        ),
    )
    inlines = [CaseColorInline, CaseFactInline, JourneyStepInline, CaseTopicInline, CaseStandingInline]

    @display(description="Case study", header=True)
    def summary(self, obj):
        return [obj.client, f"{obj.industry} · {obj.location}", obj.client.replace("Dr. ", "")[:2]]

    @display(description="Status", label=STATUS_LABELS)
    def status_label(self, obj):
        return obj.get_status_display()

    def view_on_site(self, obj):
        return f"{settings.FRONTEND_URL}/portfolio#{obj.slug}"


class JourneyDeliverableInline(SortableInline, TabularInline):
    model = JourneyDeliverable
    fields = ["label", "status", "order"]
    verbose_name_plural = "Deliverables"


class JourneyCardInline(SortableInline, TabularInline):
    model = JourneyCard
    fields = ["kicker", "title", "format", "image", "order"]
    verbose_name_plural = "Creative cards (used by the 'Creative cards' illustration)"


@admin.register(JourneyStep)
class JourneyStepAdmin(ModelAdmin):
    list_display = ["step", "visual", "order"]
    list_filter = ["case_study"]
    search_fields = ["title", "case_study__client"]
    warn_unsaved_form = True
    formfield_overrides = COMPACT_TEXT
    fieldsets = (
        (None, {"fields": ("case_study", "title", "description", ("visual", "order"))}),
        (
            "Illustration details",
            {
                "description": "Only the fields for the chosen illustration are shown.",
                "fields": (
                    "tags",
                    ("logo_note", "type_note"),
                    ("pillars", "regions"),
                    "tone",
                    ("hooks", "languages"),
                    ("site_url", "sections"),
                    "channels",
                ),
            },
        ),
    )
    conditional_fields = {
        "tags": "visual == 'identity'",
        "logo_note": "visual == 'palette'",
        "type_note": "visual == 'palette'",
        "pillars": "visual == 'strategy'",
        "regions": "visual == 'strategy'",
        "tone": "visual == 'strategy'",
        "hooks": "visual == 'copy'",
        "languages": "visual == 'copy'",
        "site_url": "visual == 'website'",
        "sections": "visual == 'website'",
        "channels": "visual == 'channels'",
    }
    inlines = [JourneyDeliverableInline, JourneyCardInline]

    @display(description="Step", header=True)
    def step(self, obj):
        return [obj.title, obj.case_study.client]
