from django.db import models


class Enquiry(models.Model):
    STATUS = [
        ("new", "New"),
        ("contacted", "Contacted"),
        ("won", "Won"),
        ("closed", "Closed"),
    ]
    BUDGETS = [
        ("under_50k", "Under ₹50,000"),
        ("50k_150k", "₹50,000 – ₹1.5 lakh"),
        ("150k_500k", "₹1.5 – 5 lakh"),
        ("over_500k", "₹5 lakh +"),
        ("unsure", "Not sure yet"),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    company = models.CharField(max_length=120, blank=True)
    service = models.CharField("Interested in", max_length=80, blank=True)
    budget = models.CharField(max_length=12, choices=BUDGETS, blank=True)
    message = models.TextField(max_length=3000)
    source = models.CharField("Sent from page", max_length=200, blank=True)
    status = models.CharField(max_length=10, choices=STATUS, default="new", db_index=True)
    notes = models.TextField("Internal notes", blank=True, help_text="Only visible to your team.")
    created_at = models.DateTimeField("Received", auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Enquiry"
        verbose_name_plural = "Enquiries"

    def __str__(self):
        return f"{self.name} — {self.created_at:%d %b %Y}"
