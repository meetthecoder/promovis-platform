from django.core.exceptions import ValidationError
from django.core.validators import RegexValidator
from django.db import models

hex_color = RegexValidator(r"^#[0-9A-Fa-f]{6}$", "Use a 6-digit hex colour, for example #8E2DE2.")

# Background styles for cards that have no uploaded image. Rendered by the frontend.
COLOR_PRESETS = [
    ("violet", "Violet"),
    ("teal", "Teal"),
    ("ember", "Ember"),
    ("amber", "Amber"),
    ("blue", "Blue"),
    ("rose", "Rose"),
]

LINES_HELP = "One item per line."
MAX_IMAGE_MB = 5


def split_lines(text: str) -> list[str]:
    return [line.strip() for line in (text or "").splitlines() if line.strip()]


def validate_image_size(file):
    if file and file.size > MAX_IMAGE_MB * 1024 * 1024:
        raise ValidationError(f"Images must be {MAX_IMAGE_MB} MB or smaller.")


class Orderable(models.Model):
    order = models.PositiveIntegerField("Order", default=0, db_index=True)
    is_active = models.BooleanField("Show on website", default=True)

    class Meta:
        abstract = True
        ordering = ["order", "id"]
