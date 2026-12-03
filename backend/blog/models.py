import math
import re

import nh3
from django.db import models
from django.utils import timezone

from website.common import COLOR_PRESETS, validate_image_size

ALLOWED_TAGS = {
    "p", "br", "h1", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "del",
    "ul", "ol", "li", "blockquote", "a", "hr", "pre", "code", "figure", "figcaption", "div",
}


class Post(models.Model):
    title = models.CharField(max_length=160)
    slug = models.SlugField(unique=True, help_text="Used in the article link. Filled in automatically from the title.")
    category = models.CharField(max_length=40, help_text="For example: Branding, Performance, Social")
    excerpt = models.TextField("Summary", max_length=300, help_text="One or two sentences shown on the article card.")
    cover = models.ImageField(
        "Cover image", upload_to="insights/", blank=True, validators=[validate_image_size],
        help_text="Optional. Landscape, at least 1600px wide.",
    )
    color = models.CharField("Card colour", max_length=12, choices=COLOR_PRESETS, default="violet",
                             help_text="Used when there's no cover image.")
    body = models.TextField("Article")
    is_published = models.BooleanField("Published", default=False)
    published_at = models.DateField("Publish date", default=timezone.localdate)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_at", "-id"]
        verbose_name = "Article"

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        # The editor produces HTML; keep only safe formatting before it reaches the website.
        self.body = nh3.clean(
            self.body or "",
            tags=ALLOWED_TAGS,
            attributes={"a": {"href", "title"}},
            url_schemes={"http", "https", "mailto", "tel"},
            link_rel="noopener noreferrer",
        )
        super().save(*args, **kwargs)

    @property
    def read_minutes(self):
        words = len(re.sub(r"<[^>]+>", " ", self.body).split())
        return max(1, math.ceil(words / 200))
