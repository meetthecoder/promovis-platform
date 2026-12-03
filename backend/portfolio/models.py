from django.db import models

from website.common import LINES_HELP, Orderable, hex_color, split_lines, validate_image_size

STATUS_CHOICES = [
    ("completed", "Completed"),
    ("in_progress", "In progress"),
    ("drafted", "Drafted"),
]


class CaseStudy(Orderable):
    client = models.CharField(max_length=100)
    slug = models.SlugField(unique=True, help_text="Used in the page link. Filled in automatically from the client name.")
    industry = models.CharField(max_length=60)
    role = models.CharField("Client's role / tagline", max_length=100, help_text="For example: Head & Neck Cancer Surgeon")
    location = models.CharField(max_length=80)
    year = models.CharField(max_length=4)
    status = models.CharField("Overall status", max_length=12, choices=STATUS_CHOICES, default="in_progress")
    title = models.CharField("Headline", max_length=160)
    brief = models.TextField("The brief")
    approach = models.TextField("Our approach")
    audience = models.TextField(blank=True, help_text=LINES_HELP)
    services = models.TextField("Services delivered", blank=True, help_text=LINES_HELP)
    theme_bg = models.CharField("Background colour", max_length=7, default="#F6EFE7", validators=[hex_color])
    theme_ink = models.CharField("Text colour", max_length=7, default="#2B1520", validators=[hex_color])
    theme_accent = models.CharField("Accent colour", max_length=7, default="#642B43", validators=[hex_color])
    theme_soft = models.CharField("Soft accent colour", max_length=7, default="#B97880", validators=[hex_color])
    website_label = models.CharField("Client website (text)", max_length=100, blank=True)
    website_url = models.URLField("Client website (link)", blank=True)

    class Meta(Orderable.Meta):
        verbose_name = "Case study"
        verbose_name_plural = "Case studies"

    def __str__(self):
        return self.client


class CaseColor(models.Model):
    case_study = models.ForeignKey(CaseStudy, on_delete=models.CASCADE, related_name="palette")
    name = models.CharField(max_length=40)
    hex = models.CharField("Colour", max_length=7, validators=[hex_color])
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Brand colour"

    def __str__(self):
        return f"{self.name} {self.hex}"


class CaseFact(models.Model):
    case_study = models.ForeignKey(CaseStudy, on_delete=models.CASCADE, related_name="facts")
    value = models.CharField(max_length=10)
    label = models.CharField(max_length=60)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Key fact"

    def __str__(self):
        return f"{self.value} {self.label}"


class JourneyStep(models.Model):
    VISUALS = [
        ("identity", "Brand position card"),
        ("palette", "Colours & type"),
        ("strategy", "Content strategy"),
        ("copy", "Phone with Reel hooks"),
        ("creatives", "Creative cards (images)"),
        ("website", "Website mock-up"),
        ("channels", "Social profiles"),
    ]
    case_study = models.ForeignKey(CaseStudy, on_delete=models.CASCADE, related_name="steps")
    order = models.PositiveIntegerField(default=0)
    title = models.CharField(max_length=80)
    description = models.TextField(max_length=500)
    visual = models.CharField("Illustration", max_length=12, choices=VISUALS, default="identity")

    tags = models.TextField("Position tags", blank=True, help_text=LINES_HELP)
    logo_note = models.CharField(max_length=100, blank=True)
    type_note = models.CharField("Typography note", max_length=100, blank=True)
    pillars = models.TextField("Content pillars", blank=True, help_text=LINES_HELP)
    regions = models.TextField("Audience regions", blank=True, help_text=LINES_HELP)
    tone = models.TextField("Tone of voice", blank=True, help_text=LINES_HELP)
    hooks = models.TextField("Reel hooks", blank=True, help_text=LINES_HELP)
    languages = models.TextField(blank=True, help_text=LINES_HELP)
    site_url = models.CharField("Website address (text)", max_length=100, blank=True)
    sections = models.TextField("Website sections", blank=True, help_text=LINES_HELP)
    channels = models.TextField(blank=True, help_text=LINES_HELP)

    class Meta:
        ordering = ["case_study", "order", "id"]
        verbose_name = "Journey step"

    def __str__(self):
        return f"{self.case_study.client}: {self.title}"

    def lines(self, field):
        return split_lines(getattr(self, field))


class JourneyDeliverable(models.Model):
    step = models.ForeignKey(JourneyStep, on_delete=models.CASCADE, related_name="items")
    label = models.CharField(max_length=100)
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="drafted")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Deliverable"

    def __str__(self):
        return self.label


class JourneyCard(models.Model):
    FORMATS = [("9:16", "9:16 (Reel / Story)"), ("4:5", "4:5 (Post)"), ("1:1", "1:1 (Square)"), ("16:9", "16:9 (Wide)")]
    step = models.ForeignKey(JourneyStep, on_delete=models.CASCADE, related_name="cards")
    kicker = models.CharField("Small label", max_length=60)
    title = models.CharField(max_length=100)
    format = models.CharField(max_length=5, choices=FORMATS, default="4:5")
    image = models.ImageField(
        upload_to="portfolio/", blank=True, validators=[validate_image_size], help_text="Optional. The real artwork."
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Creative card"

    def __str__(self):
        return self.title


class CaseTopic(models.Model):
    case_study = models.ForeignKey(CaseStudy, on_delete=models.CASCADE, related_name="topics")
    group = models.CharField("Theme", max_length=60)
    items = models.TextField("Topics", help_text=LINES_HELP)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Content theme"

    def __str__(self):
        return self.group


class CaseStanding(models.Model):
    case_study = models.ForeignKey(CaseStudy, on_delete=models.CASCADE, related_name="standing")
    label = models.CharField(max_length=60)
    value = models.CharField(max_length=120)
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="drafted")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Status line"
        verbose_name_plural = "Where it stands"

    def __str__(self):
        return self.label
