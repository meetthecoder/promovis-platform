from django.contrib import admin, messages
from unfold.admin import ModelAdmin
from unfold.contrib.filters.admin import RangeDateFilter
from unfold.decorators import action, display

from .models import Enquiry

STATUS_COLORS = {"New": "info", "Contacted": "warning", "Won": "success", "Closed": "danger"}


def new_enquiries_badge(request):
    count = Enquiry.objects.filter(status="new").count()
    return str(count) if count else ""


@admin.register(Enquiry)
class EnquiryAdmin(ModelAdmin):
    list_display = ["person", "service", "budget", "status_label", "created_at"]
    list_filter = ["status", "budget", ("created_at", RangeDateFilter)]
    list_filter_submit = True
    search_fields = ["name", "email", "company", "phone", "message"]
    readonly_fields = ["name", "email", "phone", "company", "service", "budget", "message", "source", "created_at"]
    actions = ["mark_contacted", "mark_won", "mark_closed"]
    actions_detail = ["detail_mark_contacted"]
    fieldsets = (
        ("Enquiry", {"fields": (("name", "created_at"), ("email", "phone"), ("company", "service"), "budget", "message", "source")}),
        ("Follow-up", {"fields": ("status", "notes")}),
    )

    def has_add_permission(self, request):
        return False

    @display(description="From", header=True)
    def person(self, obj):
        initials = "".join(part[0] for part in obj.name.split()[:2]).upper()
        return [obj.name, obj.email, initials]

    @display(description="Status", label=STATUS_COLORS)
    def status_label(self, obj):
        return obj.get_status_display()

    def _set_status(self, request, queryset, status, label):
        updated = queryset.update(status=status)
        messages.success(request, f"Marked {updated} enquir{'y' if updated == 1 else 'ies'} as {label}.")

    @action(description="Mark as contacted", icon="call")
    def mark_contacted(self, request, queryset):
        self._set_status(request, queryset, "contacted", "contacted")

    @action(description="Mark as won", icon="celebration")
    def mark_won(self, request, queryset):
        self._set_status(request, queryset, "won", "won")

    @action(description="Mark as closed", icon="archive")
    def mark_closed(self, request, queryset):
        self._set_status(request, queryset, "closed", "closed")

    @action(description="Mark as contacted", icon="call", url_path="mark-contacted")
    def detail_mark_contacted(self, request, object_id):
        from django.shortcuts import redirect

        Enquiry.objects.filter(pk=object_id).update(status="contacted")
        messages.success(request, "Marked as contacted.")
        return redirect("admin:contact_enquiry_change", object_id)
