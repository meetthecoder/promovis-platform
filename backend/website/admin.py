from django.contrib import admin
from django.db import models
from django.http import HttpResponseRedirect
from django.urls import reverse
from unfold.admin import ModelAdmin
from unfold.decorators import display
from unfold.widgets import UnfoldAdminTextareaWidget

from .models import (
    FeaturedProject,
    MarqueeWord,
    ProcessStep,
    Service,
    SiteSettings,
    SocialLink,
    Stat,
    Testimonial,
)

COMPACT_TEXT = {models.TextField: {"widget": UnfoldAdminTextareaWidget(attrs={"rows": 4})}}


class SortableAdmin(ModelAdmin):
    """Drag rows to reorder; toggle visibility straight from the list."""

    ordering_field = "order"
    hide_ordering_field = True
    list_editable = ["is_active"]
    list_per_page = 100
    warn_unsaved_form = True
    formfield_overrides = COMPACT_TEXT


@admin.register(SiteSettings)
class SiteSettingsAdmin(ModelAdmin):
    warn_unsaved_form = True
    fieldsets = (
        ("Contact details", {"fields": ("email", "phone", "map_label", "map_url")}),
        (
            "WhatsApp",
            {
                "fields": ("whatsapp_number", "whatsapp_message"),
                "description": "Powers the floating WhatsApp button and the WhatsApp icon in the social links.",
            },
        ),
        ("Homepage", {"fields": ("manifesto",)}),
    )

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        settings_obj = SiteSettings.load()
        if settings_obj:
            return HttpResponseRedirect(reverse("admin:website_sitesettings_change", args=[settings_obj.pk]))
        return HttpResponseRedirect(reverse("admin:website_sitesettings_add"))


@admin.register(SocialLink)
class SocialLinkAdmin(SortableAdmin):
    list_display = ["platform", "url", "is_active"]


@admin.register(Service)
class ServiceAdmin(SortableAdmin):
    list_display = ["service", "is_active"]
    search_fields = ["title", "blurb"]
    fields = ["title", "blurb", "tags", "icon", "is_active"]

    @display(description="Service", header=True)
    def service(self, obj):
        return [obj.title, obj.blurb[:90] + ("…" if len(obj.blurb) > 90 else ""), obj.title[:2]]


@admin.register(FeaturedProject)
class FeaturedProjectAdmin(SortableAdmin):
    list_display = ["project", "year", "is_active"]
    search_fields = ["client", "title"]
    fieldsets = (
        (None, {"fields": ("client", "title", "year", "tags", "link", "is_active")}),
        ("Card appearance", {"fields": ("image", "mark", "color")}),
    )

    @display(description="Project", header=True)
    def project(self, obj):
        image = {"path": obj.image.url, "squared": True, "width": 64, "height": 44} if obj.image else None
        return [obj.title, obj.client, obj.mark, image]


@admin.register(Stat)
class StatAdmin(SortableAdmin):
    list_display = ["stat", "is_active"]
    fields = ["value", "suffix", "label", "is_active"]

    @display(description="Stat", header=True)
    def stat(self, obj):
        return [f"{obj.value}{obj.suffix}", obj.label]


@admin.register(ProcessStep)
class ProcessStepAdmin(SortableAdmin):
    list_display = ["step", "is_active"]
    fields = ["title", "duration", "description", "points", "is_active"]

    @display(description="Step", header=True)
    def step(self, obj):
        return [obj.title, obj.duration]


@admin.register(Testimonial)
class TestimonialAdmin(SortableAdmin):
    list_display = ["person", "excerpt", "is_active"]
    search_fields = ["name", "company", "quote"]
    fields = ["quote", "name", "role", "company", "is_active"]

    @display(description="Client", header=True)
    def person(self, obj):
        initials = "".join(part[0] for part in obj.name.split()[:2])
        return [obj.name, f"{obj.role}, {obj.company}", initials]

    @display(description="Quote")
    def excerpt(self, obj):
        return obj.quote[:80] + ("…" if len(obj.quote) > 80 else "")


@admin.register(MarqueeWord)
class MarqueeWordAdmin(SortableAdmin):
    list_display = ["text", "is_active"]
