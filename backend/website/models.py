import re
from urllib.parse import quote

from django.core.exceptions import ValidationError
from django.db import models

from .common import COLOR_PRESETS, LINES_HELP, Orderable, split_lines, validate_image_size


class SiteSettings(models.Model):
    """Single row holding contact details and site-wide copy."""

    email = models.EmailField("Email address")
    phone = models.CharField("Phone (as displayed)", max_length=30, help_text="For example: +91 96642 45540")
    whatsapp_number = models.CharField(
        "WhatsApp number",
        max_length=20,
        help_text="Digits only, including the country code. For example: 919664245540",
    )
    whatsapp_message = models.CharField(
        "WhatsApp greeting",
        max_length=200,
        blank=True,
        help_text="Pre-filled message when a visitor taps the WhatsApp button.",
    )
    map_label = models.CharField("Map link text", max_length=60, default="Find us on Google Maps")
    map_url = models.URLField("Google Maps link", blank=True)
    manifesto = models.TextField(
        "About paragraph",
        help_text="Shown in the 'Who we are' section. Wrap words in *asterisks* to highlight them in purple.",
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Contact & settings"
        verbose_name_plural = "Contact & settings"

    def __str__(self):
        return "Contact & settings"

    def clean(self):
        if not re.fullmatch(r"\d{8,15}", self.whatsapp_number or ""):
            raise ValidationError({"whatsapp_number": "Use digits only, with the country code (8–15 digits)."})

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        return cls.objects.filter(pk=1).first()

    @property
    def phone_href(self):
        digits = re.sub(r"[^\d+]", "", self.phone)
        return f"tel:{digits}"

    @property
    def whatsapp_url(self):
        url = f"https://wa.me/{self.whatsapp_number}"
        return f"{url}?text={quote(self.whatsapp_message)}" if self.whatsapp_message else url


class SocialLink(Orderable):
    PLATFORMS = [
        ("instagram", "Instagram"),
        ("facebook", "Facebook"),
        ("linkedin", "LinkedIn"),
        ("youtube", "YouTube"),
        ("x", "X (Twitter)"),
    ]
    platform = models.CharField(max_length=20, choices=PLATFORMS)
    url = models.URLField("Profile link")

    class Meta(Orderable.Meta):
        verbose_name = "Social link"

    def __str__(self):
        return self.get_platform_display()


class Service(Orderable):
    ICONS = [
        ("compass", "Compass (strategy)"),
        ("trending", "Trending chart (performance)"),
        ("megaphone", "Megaphone (social)"),
        ("clapperboard", "Clapperboard (content)"),
        ("palette", "Palette (design)"),
        ("search", "Search (SEO)"),
        ("mail", "Mail (email marketing)"),
        ("sparkles", "Sparkles (other)"),
    ]
    title = models.CharField(max_length=80)
    blurb = models.TextField("Short description", max_length=300)
    tags = models.TextField(blank=True, help_text=LINES_HELP)
    icon = models.CharField(max_length=20, choices=ICONS, default="sparkles")

    class Meta(Orderable.Meta):
        pass

    def __str__(self):
        return self.title

    @property
    def tag_list(self):
        return split_lines(self.tags)


class FeaturedProject(Orderable):
    client = models.CharField(max_length=80)
    title = models.CharField("Project title", max_length=120)
    tags = models.TextField(blank=True, help_text=LINES_HELP)
    year = models.CharField(max_length=4)
    mark = models.CharField("Initials", max_length=3, help_text="2–3 letters shown on the card when there's no image.")
    color = models.CharField("Card colour", max_length=12, choices=COLOR_PRESETS, default="violet")
    image = models.ImageField(
        upload_to="work/", blank=True, validators=[validate_image_size], help_text="Optional. Landscape works best."
    )
    link = models.CharField(
        max_length=200, blank=True, help_text="Optional. A case study page (e.g. /portfolio) or an external URL."
    )

    class Meta(Orderable.Meta):
        verbose_name = "Featured work"
        verbose_name_plural = "Featured work"

    def __str__(self):
        return f"{self.client} — {self.title}"


class Stat(Orderable):
    value = models.PositiveIntegerField()
    suffix = models.CharField(max_length=5, blank=True, help_text="For example: +, %, x")
    label = models.CharField(max_length=60)

    class Meta(Orderable.Meta):
        pass

    def __str__(self):
        return f"{self.value}{self.suffix} {self.label}"


class ProcessStep(Orderable):
    title = models.CharField(max_length=60)
    duration = models.CharField(max_length=30, help_text="For example: Week 1, Ongoing")
    description = models.TextField(max_length=400)
    points = models.TextField("Key points", blank=True, help_text=LINES_HELP)

    class Meta(Orderable.Meta):
        verbose_name = "Process step"

    def __str__(self):
        return self.title


class Testimonial(Orderable):
    quote = models.TextField(max_length=500)
    name = models.CharField(max_length=80)
    role = models.CharField(max_length=80)
    company = models.CharField(max_length=80)

    class Meta(Orderable.Meta):
        pass

    def __str__(self):
        return f"{self.name}, {self.company}"


class MarqueeWord(Orderable):
    text = models.CharField(max_length=40)

    class Meta(Orderable.Meta):
        verbose_name = "Marquee word"

    def __str__(self):
        return self.text
