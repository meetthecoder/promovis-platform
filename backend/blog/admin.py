from django.conf import settings
from django.contrib import admin, messages
from django.db import models
from unfold.admin import ModelAdmin
from unfold.contrib.forms.widgets import WysiwygWidget
from unfold.decorators import action, display

from .models import Post


@admin.register(Post)
class PostAdmin(ModelAdmin):
    list_display = ["article", "category", "state", "published_at"]
    list_filter = ["is_published", "category"]
    search_fields = ["title", "excerpt", "body"]
    prepopulated_fields = {"slug": ("title",)}
    date_hierarchy = "published_at"
    warn_unsaved_form = True
    actions = ["publish", "unpublish"]
    formfield_overrides = {models.TextField: {"widget": WysiwygWidget}}
    fieldsets = (
        (None, {"fields": ("title", "slug", "category", "excerpt", "body")}),
        ("Card & cover", {"fields": ("cover", "color")}),
        ("Publishing", {"fields": ("is_published", "published_at")}),
    )

    def formfield_for_dbfield(self, db_field, request, **kwargs):
        if db_field.name == "excerpt":
            from unfold.widgets import UnfoldAdminTextareaWidget

            kwargs["widget"] = UnfoldAdminTextareaWidget(attrs={"rows": 3})
            return db_field.formfield(**kwargs)
        return super().formfield_for_dbfield(db_field, request, **kwargs)

    @display(description="Article", header=True)
    def article(self, obj):
        image = {"path": obj.cover.url, "squared": True, "width": 64, "height": 44} if obj.cover else None
        return [obj.title, f"{obj.read_minutes} min read", obj.title[:2], image]

    @display(description="Status", label={"Published": "success", "Draft": "warning"})
    def state(self, obj):
        return "Published" if obj.is_published else "Draft"

    @action(description="Publish selected articles", icon="publish")
    def publish(self, request, queryset):
        for post in queryset:
            post.is_published = True
            post.save()
        messages.success(request, f"Published {queryset.count()} article(s).")

    @action(description="Move selected to drafts", icon="unpublished")
    def unpublish(self, request, queryset):
        for post in queryset:
            post.is_published = False
            post.save()
        messages.success(request, f"Moved {queryset.count()} article(s) to drafts.")

    def view_on_site(self, obj):
        return f"{settings.FRONTEND_URL}/insights/{obj.slug}"
